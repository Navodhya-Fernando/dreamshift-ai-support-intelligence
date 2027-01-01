import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import worker from "../src/index.js";
import { render, renderWidget } from "../scripts/build-remy.mjs";
import { KNOWLEDGE } from "../src/remy/knowledge.js";
import { checkReply, clean, redact } from "../src/remy/guard.js";
import { parse } from "../src/remy/model.js";
import { readFacts } from "../src/remy/insights.js";
import { readMessages } from "../src/remy/routes.js";
import { SESSION, say, testEnv } from "./helpers.mjs";

const SITE = "https://dreamshift.net";
async function call(env, path, body, { origin = SITE, method = "POST", headers = {} } = {}) {
  const work = [];
  const res = await worker.fetch(new Request(`https://bot.test${path}`, {
    method, headers: { ...(origin ? { origin } : {}), ...headers }, body: method === "POST" ? JSON.stringify(body) : undefined,
  }), env, { waitUntil: (p) => work.push(p) });
  await Promise.all(work);
  return { status: res.status, headers: res.headers, data: res.headers.get("content-type")?.includes("json") ? await res.json() : await res.text() };
}
const chat = (env, content, extra = {}) => call(env, "/remy/chat", { session: SESSION, page: `${SITE}/faqs/?x=1`, messages: [{ role: "user", content }], ...extra });

test("generated files match their sources", () => {
  assert.equal(fs.readFileSync(new URL("../src/remy/knowledge.js", import.meta.url), "utf8"), render());
  assert.equal(fs.readFileSync(new URL("../public-remy/remy/widget.js", import.meta.url), "utf8"), renderWidget());
});
test("knowledge has the right prices and no internal notes", () => {
  for (const p of ["$1,300", "$1,200", "$2,200", "$650 + $650", "$500 + $500 + $400", "VPN", "two weeks"]) assert.ok(KNOWLEDGE.includes(p), p);
  for (const p of ["Safe reply", "Lead Temperature", "objection", "{{"]) assert.ok(!KNOWLEDGE.includes(p), p);
});
test("the knowledge itself passes the reply checks", () => {
  for (const line of KNOWLEDGE.split("\n")) assert.deepEqual(checkReply(line), [], line);
});
test("bad replies are caught, honest ones are not", () => {
  const bad = { "Advanced is only $999 today": "unknown_price", "It costs 1100 AUD": "unknown_price", "We guarantee you a job": "job_promise", "You'll definitely get a job": "job_promise",
    "You get a full refund": "full_refund", "Share your email and we'll call": "contact_request", "What's your phone number?": "contact_request", "See https://evil.test/x": "outside_link" };
  for (const [t, p] of Object.entries(bad)) assert.ok(checkReply(t).includes(p), t);
  for (const t of ["We can't guarantee you a job, but we do guarantee an interview.", "It isn't a full refund. You can choose 50%.", "Never share your password in this chat.",
    "We guarantee at least one job interview within 60 days.", "The roles must match your experience and visa.", "Advanced is $1,200 once, or $650 twice."]) assert.deepEqual(checkReply(t), [], t);
  for (const [t, p] of [["You’ll definitely get a job", "job_promise"], ["What’s your phone number?", "contact_request"]]) assert.ok(checkReply(t).includes(p), t);
  assert.deepEqual(checkReply("It isn’t a full refund."), []);
  assert.deepEqual(checkReply("An $85k role is realistic.", "I want $85k"), []);
});
test("contact details are removed before saving", () => {
  assert.equal(redact("I'm at sam@x.com or +61 412 345 678, on a 485 with 200 applications"), "I'm at [email] or [number], on a 485 with 200 applications");
});
test("both model formats and hidden thinking are understood", () => {
  assert.equal(parse({ response: "<think>hmm</think>Hi" }).text, "Hi");
  assert.deepEqual(parse({ tool_calls: [{ name: "show_prices", arguments: {} }] }).calls[0].name, "show_prices");
  assert.deepEqual(parse(say("", [["recommend_package", { package: "advanced" }]])).calls[0].args, { package: "advanced" });
  assert.equal(clean("Remy: Hello"), "Hello");
});
test("facts are limited to known values", () => {
  const f = readFacts('ok {"visa":"485","need":"made_up","role":"Data Analyst","answered":false,"summary":"Call 0412 345 678"}');
  assert.deepEqual([f.visa, f.need, f.role, f.answered, f.summary], ["485", null, "data analyst", false, "Call [number]"]);
  assert.equal(readFacts("nonsense").answered, null);
});
test("messages are limited and must end with the visitor", () => {
  assert.equal(readMessages([{ role: "assistant", content: "hi" }]), null);
  assert.equal(readMessages([{ role: "system", content: "x" }, { role: "user", content: "a".repeat(900) }])[0].content.length, 600);
});

test("a tool call shows a card and then gets an answer, with memory", async () => {
  const env = testEnv({ replies: [say("", [["recommend_package", { package: "advanced" }]]), say("Advanced fits you best.")], facts: { visa: "485", timing: "now", answered: true } });
  const r = await call(env, "/remy/chat", { session: SESSION, messages: [{ role: "user", content: "data analyst, 485" }, { role: "assistant", content: "One job or several?" }, { role: "user", content: "several" }] });
  assert.equal(r.status, 200);
  assert.equal(r.data.reply, "Advanced fits you best.");
  assert.equal(r.data.cards[0].package.price, "$1,200");
  assert.ok(env.seen[0].body.messages.some((m) => m.content === "data analyst, 485"));
  assert.ok(env.seen[1].body.messages.some((m) => m.role === "tool"));
});
test("buttons match what Remy says", async () => {
  const form = say("", [["offer_free_call", {}]]);
  const types = async (q, ...replies) => (await chat(testEnv({ replies }), q)).data.cards.map((c) => c.type);
  assert.deepEqual(await types("Is LinkedIn access safe?", form, say("Yes, we use a VPN.")), []);
  assert.deepEqual(await types("How can I book a call?", form, say("Start here.")), ["form"]);
  assert.deepEqual(await types("Do you help nurses?", say("Our team can tell you if we're the right fit.")), ["person"]);
  assert.deepEqual(await types("Ultimate in installments?", say("Yes. We agree the amounts on the free call.")), ["form"]);
});
test("a slow model is replaced by the backup", async () => {
  const env = testEnv({ replies: [say("Backup here.")], REMY_SLOW_MS: "20" });
  const quick = env.AI.run;
  env.AI.run = (m, b) => (m.includes("glm") ? new Promise(() => {}) : quick(m, b));
  assert.equal((await chat(env, "hi")).data.reply, "Backup here.");
});
test("Remy doesn't offer what is already on screen, or call Essential the cheapest", async () => {
  const reply = async (...replies) => (await chat(testEnv({ replies }), "price?")).data;
  const shown = say("", [["show_prices", {}]]);
  assert.equal((await reply(shown, say("It starts from $200. Would you like to see the full price card?"))).reply, "It starts from $200.");
  assert.equal((await reply(say("Two tips. Would you like to see guides?"))).reply, "Two tips. Would you like to see guides?");
  assert.ok(!/cheapest/.test((await reply(say("The Essential package is the cheapest at $1,300."))).reply));
  assert.deepEqual(checkReply("Advanced is the cheapest when paid once. Essential is not the cheapest."), []);
  assert.ok(checkReply("Leave a review and earn a $50 gift card.").includes("paid_review"));
});
test("prices button needs no AI", async () => {
  const env = testEnv();
  const r = await chat(env, "Show me prices");
  assert.equal(env.seen.length, 0);
  assert.equal(r.data.cards[0].type, "prices");
  assert.deepEqual(r.data.cards[0].packages.map((p) => p.name), ["Advanced", "Essential", "Ultimate"]);
});
test("a wrong price never reaches the visitor", async () => {
  const env = testEnv({ replies: [say("Advanced is $999.")], facts: { answered: true } });
  const r = await chat(env, "price?");
  assert.ok(!r.data.reply.includes("999"));
  assert.equal(r.data.cards[0].type, "prices");
  assert.equal(env.db.sqlite.prepare("SELECT answered FROM remy_turns").get().answered, 0);
});
test("a model failure uses the backup model, then offers a person", async () => {
  const ok = testEnv({ replies: [new Error("down"), say("Backup here.")] });
  assert.equal((await chat(ok, "hi")).data.reply, "Backup here.");
  const down = testEnv({ replies: [new Error("down"), new Error("down")] });
  const r = await chat(down, "hi");
  assert.equal(r.status, 200);
  assert.equal(r.data.cards[0].type, "person");
});
test("only the website can use the chat, and bad input is refused", async () => {
  assert.equal((await chat(testEnv(), "hi")).headers.get("access-control-allow-origin"), SITE);
  assert.equal((await call(testEnv(), "/remy/chat", {}, { origin: "https://evil.test" })).status, 403);
  assert.equal((await call(testEnv(), "/remy/chat", {}, { origin: null })).status, 403);
  const qa = { origin: "https://qa.dreamshift.net" }, ask = { session: SESSION, messages: [{ role: "user", content: "hi" }] };
  assert.equal((await call(testEnv(), "/remy/chat", ask, qa)).status, 403); // the live bot doesn't serve QA
  assert.equal((await call(testEnv({ REMY_ORIGINS: qa.origin }), "/remy/chat", ask, qa)).headers.get("access-control-allow-origin"), qa.origin);
  assert.equal((await call(testEnv(), "/remy/chat", { session: "x", messages: [] })).status, 400);
  assert.equal((await chat(testEnv({ REMY_LIMIT: { limit: async () => ({ success: false }) } }), "hi")).status, 429);
});

test("insights: facts survive later messages, previews stay out, and the key is required", async () => {
  const env = testEnv({ facts: { visa: "485", need: "no_interviews", timing: "now", topic: "pricing", answered: true } });
  await chat(env, "I'm on a 485, mail me at a@b.co", { source: "instagram" });
  env.AI.run = async (m, b) => say(b.messages[0].content.startsWith("Read a chat") ? '{"visa":null,"topic":"industry_fit","answered":false}' : "I don't know that one.");
  await chat(env, "Do you help nurses?");
  await call(env, "/remy/event", { session: SESSION, name: "form_opened" });
  await call(env, "/remy/event", { session: SESSION, name: "opened" });
  await call({ ...env, REMY_ENV: "preview" }, "/remy/chat", { session: SESSION.replace("1", "2"), messages: [{ role: "user", content: "test" }] });

  const get = (key, q = "") => call(env, `/remy/insights?days=30${q}`, null, { method: "GET", origin: null, headers: key ? { "x-remy-key": key } : {} });
  assert.equal((await get()).status, 401);
  assert.equal((await get("wrong")).status, 401);
  const { data } = await get("test-key");
  assert.equal(data.now.chats, 1);
  assert.equal(data.now.forms, 1);
  assert.equal(data.now.opens, 1);
  assert.equal(data.now.conversations, 1);
  assert.equal(data.now.answered_rate, 0.5);
  assert.deepEqual([data.visas[0].label, data.needs[0].label, data.visas[0].form_rate], ["485 graduate", "Applying, no interviews", 1]);
  assert.equal(data.gaps[0].question, "Do you help nurses?");
  assert.equal(data.sources[0].value, "instagram");
  assert.ok(data.actions.some((a) => a.title === "Too early for trends"));
  assert.ok(!JSON.stringify(env.db.sqlite.prepare("SELECT question FROM remy_turns").all()).includes("a@b.co"));
  assert.equal((await get("test-key", "&env=preview")).data.now.chats, 1);
});
test("the original bot still answers exactly as before", async () => {
  const env = testEnv();
  const r = await call(env, "/chat", { message: "Can I pay in installments?" }, { origin: "https://anything.test" });
  assert.equal(r.data.meta.answer_mode, "direct_template");
  assert.match(r.data.reply, /2 x AUD 650/);
  assert.equal(env.db.sqlite.prepare("SELECT COUNT(*) n FROM chat_sessions").get().n, 1);
  assert.equal(env.db.sqlite.prepare("SELECT COUNT(*) n FROM remy_chats").get().n, 0);
});
