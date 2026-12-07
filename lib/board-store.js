// Where the members' board keeps its posts and comments: Postgres (Neon,
// added through the Vercel Marketplace, which sets DATABASE_URL).
// memoryStore() has the same methods, for the tests.

export const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS board_members (
    email text PRIMARY KEY,
    display_name text,
    checked_at timestamptz,
    created_at timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE TABLE IF NOT EXISTS board_posts (
    id serial PRIMARY KEY,
    author_email text,
    is_society boolean NOT NULL DEFAULT false,
    pinned boolean NOT NULL DEFAULT false,
    title text NOT NULL,
    body text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now(),
    last_activity timestamptz NOT NULL DEFAULT now(),
    deleted boolean NOT NULL DEFAULT false
  )`,
  `CREATE TABLE IF NOT EXISTS board_comments (
    id serial PRIMARY KEY,
    post_id integer NOT NULL REFERENCES board_posts(id),
    author_email text,
    is_society boolean NOT NULL DEFAULT false,
    body text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now(),
    deleted boolean NOT NULL DEFAULT false
  )`,
  'CREATE INDEX IF NOT EXISTS board_comments_post ON board_comments (post_id)',
  'CREATE INDEX IF NOT EXISTS board_posts_activity ON board_posts (pinned DESC, last_activity DESC)',
];

const DEFAULT_NAME = 'A Dave';

export async function neonStore(databaseUrl) {
  if (!databaseUrl) throw new Error('DATABASE_URL is not set');
  const { neon } = await import('@neondatabase/serverless');
  const sql = neon(databaseUrl);

  return {
    async setup() { for (const statement of SCHEMA) await sql.query(statement); },

    async getMember(email) {
      const rows = await sql`SELECT email, display_name, checked_at FROM board_members WHERE email = ${email}`;
      return rows[0] || null;
    },
    async touchMember(email, checkedAt) {
      await sql`INSERT INTO board_members (email, checked_at) VALUES (${email}, ${checkedAt})
        ON CONFLICT (email) DO UPDATE SET checked_at = EXCLUDED.checked_at`;
    },
    async setDisplayName(email, name) {
      await sql`UPDATE board_members SET display_name = ${name} WHERE email = ${email}`;
    },

    async listPosts({ limit = 50 } = {}) {
      return sql`SELECT p.id, p.title, p.body, p.is_society, p.pinned, p.created_at, p.last_activity, p.author_email,
          COALESCE(m.display_name, ${DEFAULT_NAME}) AS author_name,
          (SELECT count(*)::int FROM board_comments c WHERE c.post_id = p.id AND NOT c.deleted) AS comment_count
        FROM board_posts p LEFT JOIN board_members m ON m.email = p.author_email
        WHERE NOT p.deleted
        ORDER BY p.pinned DESC, p.last_activity DESC
        LIMIT ${limit}`;
    },
    async getPost(id) {
      const [post] = await sql`SELECT p.id, p.title, p.body, p.is_society, p.pinned, p.created_at, p.author_email,
          COALESCE(m.display_name, ${DEFAULT_NAME}) AS author_name
        FROM board_posts p LEFT JOIN board_members m ON m.email = p.author_email
        WHERE p.id = ${id} AND NOT p.deleted`;
      if (!post) return null;
      post.comments = await sql`SELECT c.id, c.body, c.is_society, c.created_at, c.author_email,
          COALESCE(m.display_name, ${DEFAULT_NAME}) AS author_name
        FROM board_comments c LEFT JOIN board_members m ON m.email = c.author_email
        WHERE c.post_id = ${id} AND NOT c.deleted
        ORDER BY c.created_at`;
      return post;
    },
    async getComment(id) {
      const [row] = await sql`SELECT id, post_id, author_email FROM board_comments WHERE id = ${id} AND NOT deleted`;
      return row || null;
    },
    async createPost({ email, title, body, isSociety = false, pinned = false }) {
      const [row] = await sql`INSERT INTO board_posts (author_email, title, body, is_society, pinned)
        VALUES (${isSociety ? null : email}, ${title}, ${body}, ${isSociety}, ${pinned}) RETURNING id`;
      return row.id;
    },
    async createComment({ postId, email, body, isSociety = false }) {
      const [row] = await sql`INSERT INTO board_comments (post_id, author_email, body, is_society)
        VALUES (${postId}, ${isSociety ? null : email}, ${body}, ${isSociety}) RETURNING id`;
      await sql`UPDATE board_posts SET last_activity = now() WHERE id = ${postId}`;
      return row.id;
    },
    async deletePost(id) { await sql`UPDATE board_posts SET deleted = true WHERE id = ${id}`; },
    async deleteComment(id) { await sql`UPDATE board_comments SET deleted = true WHERE id = ${id}`; },

    // How many posts or comments someone has made recently, for rate limits.
    async countRecent(email, kind, minutes) {
      const since = new Date(Date.now() - minutes * 60 * 1000).toISOString();
      const rows = kind === 'post'
        ? await sql`SELECT count(*)::int AS n FROM board_posts WHERE author_email = ${email} AND created_at > ${since}`
        : await sql`SELECT count(*)::int AS n FROM board_comments WHERE author_email = ${email} AND created_at > ${since}`;
      return rows[0].n;
    },
    async countPosts() {
      const [row] = await sql`SELECT count(*)::int AS n FROM board_posts`;
      return row.n;
    },
  };
}

export function memoryStore() {
  const members = new Map();
  const posts = [];
  const comments = [];
  const nameOf = (email) => members.get(email)?.display_name || DEFAULT_NAME;
  const live = (rows) => rows.filter((r) => !r.deleted);

  return {
    members, posts, comments,
    async setup() {},
    async getMember(email) { return members.get(email) || null; },
    async touchMember(email, checkedAt) {
      members.set(email, { email, display_name: null, ...members.get(email), checked_at: checkedAt });
    },
    async setDisplayName(email, name) { if (members.has(email)) members.get(email).display_name = name; },
    async listPosts() {
      return live(posts)
        .map((p) => ({ ...p, author_name: nameOf(p.author_email), comment_count: live(comments).filter((c) => c.post_id === p.id).length }))
        .sort((a, b) => (b.pinned - a.pinned) || (b.last_activity - a.last_activity));
    },
    async getPost(id) {
      const p = live(posts).find((x) => x.id === Number(id));
      if (!p) return null;
      return {
        ...p, author_name: nameOf(p.author_email),
        comments: live(comments).filter((c) => c.post_id === p.id).map((c) => ({ ...c, author_name: nameOf(c.author_email) })),
      };
    },
    async getComment(id) { return live(comments).find((c) => c.id === Number(id)) || null; },
    async createPost({ email, title, body, isSociety = false, pinned = false }) {
      const now = new Date(Date.now() + posts.length);
      const id = posts.length + 1;
      posts.push({ id, author_email: isSociety ? null : email, title, body, is_society: isSociety, pinned, created_at: now, last_activity: now, deleted: false });
      return id;
    },
    async createComment({ postId, email, body, isSociety = false }) {
      const id = comments.length + 1;
      comments.push({ id, post_id: Number(postId), author_email: isSociety ? null : email, body, is_society: isSociety, created_at: new Date(), deleted: false });
      const post = posts.find((p) => p.id === Number(postId));
      if (post) post.last_activity = new Date(Date.now() + 1000 + id);
      return id;
    },
    async deletePost(id) { const p = posts.find((x) => x.id === Number(id)); if (p) p.deleted = true; },
    async deleteComment(id) { const c = comments.find((x) => x.id === Number(id)); if (c) c.deleted = true; },
    async countRecent(email, kind, minutes) {
      const since = Date.now() - minutes * 60 * 1000;
      return (kind === 'post' ? posts : comments).filter((r) => r.author_email === email && r.created_at.getTime() > since).length;
    },
    async countPosts() { return posts.length; },
  };
}
