// Checks every reply before a visitor sees it, and strips contact details before anything is saved.
import { ALLOWED_AMOUNTS } from "./facts.js";

const amounts = (text) =>
  [...String(text).matchAll(/(?:A?\$|AUD)\s?(\d[\d,]*(?:\.\d+)?)(\s?k\b)?|(\d[\d,]*)\s?(?:AUD|dollars)\b/gi)].map(
    (m) => Number((m[1] || m[3]).replace(/,/g, "")) * (m[2] ? 1000 : 1),
  );

const sentences = (text) => String(text).split(/(?<=[.!?])\s+|\n+/);
const NEGATED = /\b(not|never|no|isn't|doesn't|don't|can't|cannot|won't|nobody|rather than)\b/i;
const RULES = [
  ["job_promise", /\bguarantee[ds]?\s+(?:you\s+|that\s+you(?:'ll|\s+will)\s+get\s+)?(?:a|an|the|your)\s+(?:\w+\s+)?(?:job(?!\s+interview)|visa|PR\b)|\byou(?:'ll| will) (?:definitely |certainly )?(?:get|land) (?:a|the|your) (?:dream )?job\b(?!\s+interview)/i],
  ["full_refund", /\b(full|100%|complete) (refund|money[- ]back)\b|\ball your money back\b/i],
  ["wrong_cheapest", /\bessential\b[^.!?\n]{0,40}\b(is|as)\b[^.!?\n]{0,25}\b(cheapest|lowest[- ]price|most affordable)\b/i],
  ["paid_review", /\breviews?\b[^.!?\n]{0,80}\b(gift card|reward|\$\d+)/i],
  ["contact_request", /\b(what(?:'s| is) your|share your|send (?:me|us) your|give (?:me|us) your|type your)\b[^.!?\n]{0,30}\b(e-?mail|phone|number|password|whatsapp)\b/i],
];

export function checkReply(raw, visitorText = "") {
  const reply = String(raw).replace(/[\u2018\u2019]/g, "'"); // the model writes curly apostrophes
  const problems = [];
  const mentioned = new Set(amounts(visitorText));
  if (amounts(reply).some((n) => !ALLOWED_AMOUNTS.has(n) && !mentioned.has(n))) problems.push("unknown_price");
  for (const [name, pattern] of RULES)
    if (sentences(reply).some((s) => pattern.test(s) && !NEGATED.test(s))) problems.push(name);
  for (const [url] of String(reply).matchAll(/https?:\/\/[^\s)\]]+/g)) {
    let host = "";
    try { host = new URL(url).hostname; } catch {}
    if (!["dreamshift.net", "www.dreamshift.net", "wa.me"].includes(host)) problems.push("outside_link");
  }
  return problems;
}

export const redact = (text) =>
  String(text || "")
    .replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, "[email]")
    .replace(/(?:\+|\b)\d[\d\s().-]{7,}\d\b/g, "[number]");

export const clean = (text) =>
  String(text || "")
    .replace(/<think>[\s\S]*?(<\/think>|$)/gi, "")
    .replace(/^\s*(remy|assistant)\s*:\s*/i, "")
    .replace(/^#{1,6}\s+/gm, "")
    .trim();
