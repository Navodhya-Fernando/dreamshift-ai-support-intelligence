# Remy

The new website chat. It runs beside the original bot: `/chat` and its dashboard are unchanged.

| To change | Edit | Then |
|---|---|---|
| Prices, payment plans, links | `src/remy/facts.js` | `npm run build:remy` |
| What Remy knows | `remy/knowledge.md` | `npm run build:remy` |
| How Remy behaves, his tools | `src/remy/agent.js` | |
| Checks on every reply | `src/remy/guard.js` | |
| The chat window | `remy/widget.src.js` | `npm run build:remy` |
| What the insights record | `src/remy/insights.js` | |

Run `npm test` before every deploy.

## Try it (the live bot is not affected)
```bash
npm install
npx wrangler login
npx wrangler d1 migrations apply dreamshift-ai-db --remote   # adds Remy's own tables
npx wrangler deploy --env preview
```
Open `<preview address>/remy/demo.html`, then run the 50 test questions:
```bash
npm run eval:remy -- <preview address>
```
Read `remy-eval.md` afterwards. Preview chats are marked `preview` and kept out of reports.

## Go live
1. Merge this branch and run `npx wrangler deploy`.
2. Set the portal key: `npx wrangler secret put REMY_INSIGHTS_KEY`. Use a long random value, and give the portal the same one.
3. On the website, replace the old chat script with `public-remy/remy/widget.js` and add `data-api="https://dreamshift-bot.dreamshift-kb.workers.dev"` to its script tag.
4. Open the form from Remy, submit one test lead, and check that Airtable shows `UTM campaign = remy`. Bookings are matched on this tag.

## Settings
`REMY_MODEL` and `REMY_FALLBACK_MODEL` change the Workers AI models. `REMY_ORIGINS` (comma separated) allows other sites to use the chat.

## Privacy
Remy never asks for contact details. If someone types an email or phone number, it is removed before the chat is saved. The form link carries the chat's random ID so results can be matched to leads; say so in the website's privacy policy.
