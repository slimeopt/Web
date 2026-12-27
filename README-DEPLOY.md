# Slime Protect v44 — Cloudflare (free) deploy guide

Same site as v44 Netlify, converted: Netlify Functions -> Cloudflare
Worker, Netlify Blobs -> Cloudflare KV (free plan).
NO admin password setup — instant deploy. Admin login: SlimePro
(your password). High Protection unchanged (VM).

## Easiest: GitHub -> Cloudflare (phone-friendly)
1. Upload this folder to a GitHub repo.
2. Cloudflare dashboard -> Workers & Pages -> Create -> Import a repository.
3. Pick the repo, deploy.
4. Create KV namespace named SCRIPTS, bind it to the Worker
   (Settings -> Bindings -> KV namespace, variable name: SCRIPTS).
5. Redeploy. Site: https://slime-protect.<your-name>.workers.dev

## Or with a computer (Node.js)
    npm install -g wrangler
    npx wrangler login
    npx wrangler kv namespace create SCRIPTS
Paste the id into wrangler.toml, then:
    npx wrangler deploy

## Notes
- Old Netlify data (users/scripts) does NOT move. Fresh start.
- KV is eventually consistent: changes may take a few seconds.
- Update LootLabs/Linkvertise destination URLs to the new domain.
