// The Society's opening threads on the members' board, posted as "The Society"
// (never as made-up members). Added once, to an empty board.

export const OPENING_THREADS = [
  {
    pinned: true,
    title: 'Welcome to the Dave Board',
    body: `Fellow Daves,

This is the members' message board: a place for Daves to talk to other Daves, and nobody else. Only members of the Society (and Daves with a gift membership) can see it.

Three rules:

1. Be nice. Every Dave is somebody's Dave.
2. No selling, no spam, nothing you wouldn't say to a Dave's face.
3. If you're not a Dave, you're a Dave while you're here.

Start a thread about anything Dave-related, or reply to one of ours below. The committee reads everything, and the best bits may end up in The Dave Dispatch.

Yours in Daveness,
The Society`,
  },
  {
    title: 'Introduce yourself: which Dave are you?',
    body: `Dave, David, Davey, Dai, Dafydd, Davide, Dawid, or a Dave by choice?

Tell the board who you are, where you're from, and what people get wrong about your name. We'll start: The Society has been called "Steve" by accident more times than it would like to admit.`,
  },
  {
    title: 'Dave or David? Settle it here',
    body: `Some Daves are Daves. Some insist on David. Some are Dave to their friends and David to their bank.

Which are you, and when did you decide? Has anyone ever been promoted from David to Dave, or demoted the other way?`,
  },
  {
    title: 'Dave of the Month: nominations open',
    body: `Every issue of The Dave Dispatch names a Dave of the Month. January's was Dave Brubeck.

Who should be next? Famous Daves, historical Daves, or the Dave who fixed your boiler on Christmas Eve all count. Reply with your nomination and one sentence on why. The committee's decision is final and slightly arbitrary.`,
  },
  {
    title: 'Daves in the wild',
    body: `Seen a shop, a boat, a pub, a dog or a road named Dave? Post it here.

Tell us where it was. The committee is building a map of Dave.`,
  },
];

// Creates the tables if they're missing, and adds the opening threads to an
// empty board. Safe to run any number of times.
export async function setUpBoard(store) {
  await store.setup();
  if ((await store.countPosts()) > 0) return { seeded: 0 };
  // Oldest first, so the welcome post ends up top (it's pinned anyway).
  for (const thread of [...OPENING_THREADS].reverse()) {
    await store.createPost({ title: thread.title, body: thread.body, isSociety: true, pinned: Boolean(thread.pinned) });
  }
  return { seeded: OPENING_THREADS.length };
}
