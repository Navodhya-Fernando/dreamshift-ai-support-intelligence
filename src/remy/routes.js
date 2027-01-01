import { LINKS } from "./facts.js";
import { runRemy } from "./agent.js";
import { EVENTS, readInsights, saveEvent, saveTurn } from "./insights.js";

const MAX_TEXT = 600, MAX_MESSAGES = 16, MAX_BODY = 24_000;
const SITES = ["https://dreamshift.net", "https://www.dreamshift.net"];

function allowed(request, env) {
  const origin = request.headers.get("origin");
  const extra = String(env.REMY_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
  return [...SITES, ...extra, new URL(request.url).origin].includes(origin) ? origin : null;
}
const json = (body, status = 200, origin) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json", "cache-control": "no-store", vary: "origin",
      ...(origin ? { "access-control-allow-origin": origin, "access-control-allow-headers": "content-type", "access-control-allow-methods": "POST, OPTIONS" } : {}),
    },
  });

const SESSION = /^[0-9a-f-]{36}$/;
const text = (v, n) => (typeof v === "string" && v.trim() ? v.trim().slice(0, n) : null);

function metaOf(body, request) {
  let page = null;
  try { page = new URL(body.page).pathname.slice(0, 120); } catch {}
  return { page, source: text(body.source, 60), medium: text(body.medium, 60), campaign: text(body.campaign, 80), country: request.cf?.country || null };
}

export function readMessages(list) {
  if (!Array.isArray(list)) return null;
  const messages = list.slice(-MAX_MESSAGES)
    .filter((m) => m && ["user", "assistant"].includes(m.role) && text(m.content, 1))
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, m.role === "user" ? MAX_TEXT : 1500) }));
  while (messages.length && messages[0].role !== "user") messages.shift();
  return messages.length && messages.at(-1).role === "user" ? messages : null;
}

async function sameKey(a, b) {
  const hash = async (v) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(v)));
  const [x, y] = await Promise.all([hash(a), hash(b)]);
  return x.reduce((d, v, i) => d | (v ^ y[i]), 0) === 0;
}

export async function remyRoute(request, env, ctx) {
  const url = new URL(request.url);
  const db = env.DB || env.dreamshift_ai_db || null;

  // Server to server only (the portal). The key is accepted in a header, never in the address.
  if (url.pathname === "/remy/insights" && request.method === "GET") {
    if (!env.REMY_INSIGHTS_KEY) return json({ error: "REMY_INSIGHTS_KEY is not set" }, 503);
    if (!(await sameKey(request.headers.get("x-remy-key") || "", env.REMY_INSIGHTS_KEY))) return json({ error: "Unauthorized" }, 401);
    if (!db) return json({ error: "No database" }, 503);
    const days = Math.min(180, Math.max(1, Number.parseInt(url.searchParams.get("days"), 10) || 30));
    const environment = url.searchParams.get("env") === "preview" ? "preview" : "production";
    return json(await readInsights(env, db, { days, environment }));
  }

  const origin = allowed(request, env);
  if (!origin) return json({ error: "Not allowed" }, 403);
  if (request.method === "OPTIONS") return json({}, 200, origin);
  if (request.method !== "POST" || !["/remy/chat", "/remy/event"].includes(url.pathname)) return json({ error: "Not found" }, 404, origin);

  const raw = await request.text();
  let body;
  try { body = raw.length <= MAX_BODY ? JSON.parse(raw) : null; } catch {}
  if (!body || !SESSION.test(body.session || "")) return json({ error: "Invalid request" }, 400, origin);
  if (env.REMY_LIMIT) {
    const { success } = await env.REMY_LIMIT.limit({ key: request.headers.get("cf-connecting-ip") || "unknown" });
    if (!success) return json({ reply: "You're going a bit fast for me. Give me a minute, or message our team.", cards: [{ type: "person", url: LINKS.whatsapp }] }, 429, origin);
  }
  const meta = metaOf(body, request);

  if (url.pathname === "/remy/event") {
    if (!EVENTS.includes(body.name)) return json({ error: "Unknown event" }, 400, origin);
    if (db) ctx.waitUntil(saveEvent(env, db, { session: body.session, name: body.name, meta }).catch((e) => console.error("REMY_EVENT_ERROR", String(e))));
    return json({ ok: true }, 200, origin);
  }

  const messages = readMessages(body.messages);
  if (!messages) return json({ error: "Invalid messages" }, 400, origin);
  const started = Date.now();
  const result = await runRemy(env, { messages, page: meta.page });
  const ms = Date.now() - started;
  if (db) ctx.waitUntil(saveTurn(env, db, { session: body.session, meta, messages, result, ms }).catch((e) => console.error("REMY_SAVE_ERROR", String(e))));
  return json({ reply: result.reply, cards: result.cards }, 200, origin);
}
