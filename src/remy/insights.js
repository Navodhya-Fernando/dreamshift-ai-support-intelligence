// Turns chats into facts the team can act on.
import { ask } from "./model.js";
import { redact } from "./guard.js";

export const FIELDS = {
  need: ["no_interviews", "no_local_experience", "no_time_to_apply", "cv_help", "linkedin_help", "one_job", "career_change", "interview_help", "other"],
  industry: ["it", "construction", "engineering", "accounting_finance", "logistics", "hr_admin", "science_tech", "sales_marketing", "healthcare", "other"],
  visa: ["485", "student", "pr_citizen", "sponsored", "regional_skilled", "dependent", "other_visa", "outside_australia"],
  timing: ["now", "within_30_days", "1_3_months", "exploring"],
  package: ["essential", "advanced", "ultimate"],
  objection: ["price", "trust", "timing", "guarantee_doubt", "can_do_it_myself", "ai_written_worry", "needs_to_think", "other"],
  topic: ["pricing", "payment_plans", "package_choice", "guarantee", "refund", "process", "turnaround", "linkedin_access", "eligibility_visa", "industry_fit", "job_application_support", "interview_help", "job_search_advice", "reviews_trust", "referral", "booking", "human_help", "other"],
};

const SYSTEM = `Read a chat between a website visitor and Remy. Return one JSON object and nothing else.
Use null whenever the visitor did not clearly say it. Never guess. Never include names, emails, phone numbers or employers.
Keys and allowed values:
${Object.entries(FIELDS).map(([k, v]) => `"${k}": ${v.join(" | ")} | null`).join("\n")}
"role": target job title in lower case, max 4 words, or null
"answered": true if Remy's LAST reply answered the visitor's LAST message, otherwise false
"summary": max 20 words on what the visitor needs, without personal details
"topic" is about the visitor's LAST message only.`;

export function readFacts(text) {
  let raw = {};
  try { raw = JSON.parse(String(text).match(/\{[\s\S]*\}/)?.[0] || "{}"); } catch {}
  const out = {};
  for (const [key, allowed] of Object.entries(FIELDS)) out[key] = allowed.includes(raw[key]) ? raw[key] : null;
  const short = (v, n) => (typeof v === "string" && v.trim() && v.trim().toLowerCase() !== "null" ? redact(v.trim()).slice(0, n) : null);
  out.role = short(raw.role, 40)?.toLowerCase() || null;
  out.summary = short(raw.summary, 200);
  out.answered = typeof raw.answered === "boolean" ? raw.answered : null;
  return out;
}

export async function saveTurn(env, db, { session, meta, messages, result, ms }) {
  const question = redact(messages.at(-1).content).slice(0, 600);
  const answer = redact(result.reply).slice(0, 1500);
  let facts = readFacts("{}");
  if (result.model === "shortcut") facts = { ...facts, topic: "pricing", answered: true };
  else if (result.model !== "offline") {
    try {
      const chat = [...messages, { role: "assistant", content: result.reply }].slice(-12)
        .map((m) => `${m.role === "user" ? "Visitor" : "Remy"}: ${redact(m.content)}`).join("\n");
      const out = await ask(env, { messages: [{ role: "system", content: SYSTEM }, { role: "user", content: chat }], maxTokens: 300, temperature: 0 });
      facts = readFacts(out.text);
    } catch (e) { console.error("REMY_FACTS_ERROR", String(e?.message || e)); }
  }
  // An error or a blocked reply is never a good answer, whatever the model thinks.
  if (result.problems.length) facts.answered = false;

  const environment = env.REMY_ENV || "production";
  const keep = ["need", "industry", "role", "visa", "timing", "package", "objection", "summary"];
  await db.batch([
    db.prepare(
      `INSERT INTO remy_chats (session_id, env, questions, page, source, medium, campaign, country, ${keep.join(", ")})
       VALUES (?, ?, 1, ?, ?, ?, ?, ?, ${keep.map(() => "?").join(", ")})
       ON CONFLICT(session_id) DO UPDATE SET last_at = CURRENT_TIMESTAMP, questions = remy_chats.questions + 1,
       ${keep.map((k) => `${k} = COALESCE(excluded.${k}, remy_chats.${k})`).join(", ")}`,
    ).bind(session, environment, meta.page, meta.source, meta.medium, meta.campaign, meta.country, ...keep.map((k) => facts[k])),
    db.prepare(
      `INSERT INTO remy_turns (id, session_id, question, answer, topic, answered, problems, model, ms, tokens_in, tokens_out)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    ).bind(crypto.randomUUID(), session, question, answer, facts.topic, facts.answered === null ? null : Number(facts.answered),
      result.problems.join(",") || null, result.model, ms, result.usage.input, result.usage.output),
  ]);
}

const EVENT_COLUMN = { form_opened: "form_at", person_opened: "person_at", resource_opened: "resource_at" };
export const EVENTS = ["opened", ...Object.keys(EVENT_COLUMN)];

export async function saveEvent(env, db, { session, name, meta }) {
  const environment = env.REMY_ENV || "production";
  if (name === "opened")
    return db.prepare("INSERT OR IGNORE INTO remy_opens (session_id, env) VALUES (?, ?)").bind(session, environment).run();
  const column = EVENT_COLUMN[name];
  return db.prepare(
    `INSERT INTO remy_chats (session_id, env, page, source, medium, campaign, country, ${column}) VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
     ON CONFLICT(session_id) DO UPDATE SET ${column} = COALESCE(remy_chats.${column}, CURRENT_TIMESTAMP), last_at = CURRENT_TIMESTAMP`,
  ).bind(session, environment, meta.page, meta.source, meta.medium, meta.campaign, meta.country).run();
}

// ---------------------------------------------------------------- reading
const rate = (part, total) => (total ? part / total : null);
export const MIN_SAMPLE = 20;

const LABELS = {
  no_interviews: "Applying, no interviews", no_local_experience: "No local experience", no_time_to_apply: "No time to apply", cv_help: "CV help",
  linkedin_help: "LinkedIn help", one_job: "One specific job", career_change: "Career change", interview_help: "Interview help",
  it: "IT", hr_admin: "HR and admin", accounting_finance: "Accounting and finance", science_tech: "Science and tech", sales_marketing: "Sales and marketing",
  485: "485 graduate", pr_citizen: "PR or citizen", regional_skilled: "Regional or skilled", outside_australia: "Outside Australia", other_visa: "Other visa",
  now: "Right away", within_30_days: "Within 30 days", "1_3_months": "In 1–3 months", exploring: "Just exploring",
  guarantee_doubt: "Doubts the guarantee", can_do_it_myself: "Can do it myself", ai_written_worry: "Worried it's AI-written", needs_to_think: "Needs to think",
  linkedin_access: "LinkedIn access", eligibility_visa: "Visa and eligibility", reviews_trust: "Reviews and trust", job_application_support: "Applying on their behalf",
};
export const label = (v) => LABELS[v] || String(v).replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());

export function recommend({ now, topics, objections, needs, gaps }) {
  const out = [];
  const pc = (x) => `${Math.round(x * 100)}%`;
  if (gaps.length)
    out.push({ priority: "high", title: "Answer these in Remy's knowledge", why: `${now.unanswered} of ${now.judged} judged questions weren't answered well.`, action: `Start with: "${gaps[0].question}"` });
  if (now.chats < MIN_SAMPLE) {
    out.push({ priority: "info", title: "Too early for trends", why: `Only ${now.chats} chats in this period. Patterns need at least ${MIN_SAMPLE}.`, action: "Read the recent chats for now." });
    return out;
  }
  const objection = objections[0];
  if (objection && objection.count >= 5 && objection.count / now.chats >= 0.1)
    out.push({ priority: "high", title: `"${objection.label}" is the main worry`, why: `It came up in ${objection.count} of ${now.chats} chats (${pc(objection.count / now.chats)}).`, action: "Brief the sales team, and answer it on the package page and in content." });
  const need = needs[0];
  if (need && need.count >= 5)
    out.push({ priority: "medium", title: `Most common need: ${need.label.toLowerCase()}`, why: `${need.count} chats, and ${pc(need.form_rate)} of them opened the form.`, action: "Use this wording in ads, posts and the next webinar topic." });
  const topic = topics.find((t) => t.count >= 10 && t.answered_rate !== null && t.answered_rate < 0.7);
  if (topic)
    out.push({ priority: "medium", title: `Weak answers on ${topic.label.toLowerCase()}`, why: `Only ${pc(topic.answered_rate)} of ${topic.count} questions were answered well.`, action: "Add more detail on this topic to remy/knowledge.md." });
  if (now.ready >= 10 && rate(now.ready_form, now.ready) < 0.3)
    out.push({ priority: "high", title: "Ready visitors aren't opening the form", why: `${now.ready_form} of ${now.ready} who wanted to start within 30 days opened it.`, action: "Read their chats and test a different invitation." });
  const order = ["high", "medium", "info"];
  return out.sort((x, y) => order.indexOf(x.priority) - order.indexOf(y.priority));
}

export async function readInsights(env, db, { days, environment }) {
  const all = async (sql, ...p) => (await db.prepare(sql).bind(...p).all()).results || [];
  const from = `-${days} days`, before = `-${days * 2} days`;
  const totals = async (a, b) => {
    const where = "env = ? AND started_at >= datetime('now', ?) AND started_at < datetime('now', ?)";
    const [c] = await all(`SELECT COUNT(*) chats, COALESCE(SUM(questions >= 2), 0) conversations, COALESCE(SUM(form_at IS NOT NULL), 0) forms,
      COALESCE(SUM(person_at IS NOT NULL), 0) person, COALESCE(SUM(resource_at IS NOT NULL), 0) resources, COALESCE(SUM(timing IN ('now','within_30_days')), 0) ready,
      COALESCE(SUM(timing IN ('now','within_30_days') AND form_at IS NOT NULL), 0) ready_form FROM remy_chats WHERE ${where}`, environment, a, b);
    const [t] = await all(`SELECT COUNT(*) questions, COUNT(t.answered) judged, COALESCE(SUM(t.answered = 0), 0) unanswered, ROUND(AVG(t.ms)) avg_ms,
      COALESCE(SUM(t.problems IS NOT NULL), 0) blocked FROM remy_turns t JOIN remy_chats c USING (session_id)
      WHERE c.env = ? AND t.at >= datetime('now', ?) AND t.at < datetime('now', ?)`, environment, a, b);
    const [o] = await all("SELECT COUNT(*) opens FROM remy_opens WHERE env = ? AND at >= datetime('now', ?) AND at < datetime('now', ?)", environment, a, b);
    return { ...o, ...c, ...t, form_rate: rate(c.forms, c.chats), answered_rate: t.judged ? 1 - t.unanswered / t.judged : null };
  };
  const by = async (field) =>
    (await all(`SELECT ${field} value, COUNT(*) count, SUM(form_at IS NOT NULL) forms FROM remy_chats
      WHERE env = ? AND started_at >= datetime('now', ?) AND ${field} IS NOT NULL GROUP BY 1 ORDER BY 2 DESC LIMIT 12`, environment, from))
      .map((r) => ({ value: r.value, label: label(r.value), count: r.count, forms: r.forms, form_rate: rate(r.forms, r.count) }));

  const [now, previous, needs, visas, industries, roles, timings, packages, objections, sources, topicRows, gaps, recent, daily] = await Promise.all([
    totals(from, "+1 minute"), totals(before, from), by("need"), by("visa"), by("industry"), by("role"), by("timing"), by("package"), by("objection"), by("source"),
    all(`SELECT t.topic value, COUNT(*) count, AVG(t.answered) answered_rate FROM remy_turns t JOIN remy_chats c USING (session_id)
      WHERE c.env = ? AND t.at >= datetime('now', ?) AND t.topic IS NOT NULL GROUP BY 1 ORDER BY 2 DESC LIMIT 12`, environment, from),
    all(`SELECT MIN(t.question) question, t.topic, COUNT(*) count, MAX(t.at) last_at FROM remy_turns t JOIN remy_chats c USING (session_id)
      WHERE c.env = ? AND t.at >= datetime('now', ?) AND t.answered = 0 GROUP BY LOWER(TRIM(t.question, ' ?.!')) ORDER BY 3 DESC, 4 DESC LIMIT 25`, environment, from),
    all(`SELECT session_id, last_at, questions, need, industry, role, visa, timing, package, objection, summary, source, form_at IS NOT NULL form_opened
      FROM remy_chats WHERE env = ? AND started_at >= datetime('now', ?) AND questions > 0 ORDER BY last_at DESC LIMIT 30`, environment, from),
    all(`SELECT date(started_at) day, COUNT(*) chats, SUM(form_at IS NOT NULL) forms FROM remy_chats
      WHERE env = ? AND started_at >= datetime('now', ?) GROUP BY 1 ORDER BY 1`, environment, from),
  ]);
  const topics = topicRows.map((t) => ({ ...t, label: label(t.value) }));
  const named = recent.map((r) => ({ ...r, form_opened: Boolean(r.form_opened),
    ...Object.fromEntries(["need", "industry", "visa", "timing", "package", "objection"].map((k) => [k, r[k] ? label(r[k]) : null])) }));
  return {
    ok: true, generated_at: new Date().toISOString(), days, environment, min_sample: MIN_SAMPLE, now, previous,
    actions: recommend({ now, topics, objections, needs, gaps }),
    needs, visas, industries, roles, timings, packages, objections, sources, topics,
    gaps: gaps.map((g) => ({ ...g, topic: g.topic ? label(g.topic) : null })), recent: named, daily,
  };
}
