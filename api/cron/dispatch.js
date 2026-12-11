// Sends The Dave Dispatch when an issue is due. Called daily by
// .github/workflows/dispatch.yml with the CRON_SECRET. Add ?dry=1 to see what
// it would do without sending anything.

import { handleDispatchCron } from '../../lib/dispatch-send.js';
import { issues } from '../../content/dispatch/index.mjs';
import { posts } from '../../content/posts.mjs';

export const POST = (request) => handleDispatchCron(request, process.env, { issues, posts });
