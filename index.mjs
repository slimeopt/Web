// Slime Protect on Cloudflare Workers (free plan)
// Storage: Workers KV namespace bound as SCRIPTS (see wrangler.toml)
import site from '../lib/site.mjs';

export default {
  fetch(req, env) {
    const kv = env.SCRIPTS;
    return site.fetch(req, {
      ...env,
      SCRIPTS: {
        get: key => kv.get(key),
        put: (key, value) => kv.put(key, value),
        delete: key => kv.delete(key),
        // KV lists max 1000 keys per call; collect all pages
        list: async (options = {}) => {
          const keys = [];
          let cursor;
          do {
            const page = await kv.list({ prefix: options.prefix, cursor });
            for (const k of page.keys) keys.push({ name: k.name });
            cursor = page.list_complete ? undefined : page.cursor;
          } while (cursor);
          return { keys };
        }
      }
    });
  }
};
