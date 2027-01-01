// Calls Workers AI and hides the differences between model response formats.
import { clean } from "./guard.js";

export const MODEL = "@cf/zai-org/glm-4.7-flash";
export const FALLBACK = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";

function args(value) {
  if (value && typeof value === "object") return value;
  try { return JSON.parse(value || "{}") || {}; } catch { return {}; }
}

export function parse(raw) {
  const message = raw?.choices?.[0]?.message;
  const calls = message?.tool_calls || raw?.tool_calls || [];
  const response = message ? message.content : raw?.response;
  return {
    text: clean(typeof response === "object" && response ? JSON.stringify(response) : response),
    calls: calls.map((c, i) => ({ id: c.id || `call_${i}`, name: c.function?.name || c.name, args: args(c.function?.arguments ?? c.arguments) })),
    usage: { input: raw?.usage?.prompt_tokens || 0, output: raw?.usage?.completion_tokens || 0 },
  };
}

const SLOW_AFTER = 9000; // some replies took 13 to 23 seconds, so switch to the backup model instead of waiting
const within = (ms, work) => {
  let timer;
  return Promise.race([work, new Promise((_, no) => { timer = setTimeout(() => no(new Error("Too slow")), ms); })]).finally(() => clearTimeout(timer));
};

export async function ask(env, { messages, tools, maxTokens = 500, temperature = 0.3 }) {
  const models = [env.REMY_MODEL || MODEL, env.REMY_FALLBACK_MODEL || FALLBACK];
  let last;
  for (const model of models) {
    try {
      const body = { messages, temperature };
      if (tools) body.tools = tools;
      if (model.includes("/zai-org/")) {
        body.max_completion_tokens = maxTokens;
        body.chat_template_kwargs = { enable_thinking: false };
      } else body.max_tokens = maxTokens;
      const out = parse(await within(Number(env.REMY_SLOW_MS) || SLOW_AFTER, env.AI.run(model, body)));
      if (out.text || out.calls.length) return { ...out, model };
      last = new Error("Empty reply");
    } catch (e) { last = e; }
    console.error("REMY_MODEL_ERROR", model, String(last?.message || last));
  }
  throw last;
}
