import fs from "node:fs";
import { DatabaseSync } from "node:sqlite";

// Enough of Cloudflare D1's interface to run the real SQL against SQLite.
export function testDb() {
  const sqlite = new DatabaseSync(":memory:");
  for (const f of ["0001_chat_analytics.sql", "0002_remy.sql"]) sqlite.exec(fs.readFileSync(new URL(`../migrations/${f}`, import.meta.url), "utf8"));
  const prepare = (sql) => {
    const make = (args) => ({
      bind: (...a) => make(a),
      run: async () => sqlite.prepare(sql).run(...args),
      all: async () => ({ results: sqlite.prepare(sql).all(...args).map((r) => ({ ...r })) }),
    });
    return make([]);
  };
  return { sqlite, prepare, batch: async (list) => { for (const s of list) await s.run(); } };
}

export const say = (content, calls = []) => ({
  choices: [{ message: { content, tool_calls: calls.map(([name, args], i) => ({ id: `c${i}`, function: { name, arguments: JSON.stringify(args || {}) } })) } }],
  usage: { prompt_tokens: 100, completion_tokens: 20 },
});

/** replies: answers for the visitor, in order. facts: what the background reader returns. */
export function testEnv({ replies = [], facts = {}, ...rest } = {}) {
  const seen = [], db = testDb();
  return {
    seen, db, dreamshift_ai_db: db, REMY_INSIGHTS_KEY: "test-key",
    AI: { run: async (model, body) => {
      seen.push({ model, body });
      if (body.messages[0].content.startsWith("Read a chat")) return say(JSON.stringify(facts));
      const next = replies.shift();
      if (next instanceof Error) throw next;
      return next ?? say("Happy to help.");
    } },
    ...rest,
  };
}
export const SESSION = "11111111-2222-4333-8444-555555555555";
