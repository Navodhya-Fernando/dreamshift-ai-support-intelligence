// Turns remy/knowledge.md into src/remy/knowledge.js, filling in prices from facts.js.
import fs from "node:fs";
import { PLACEHOLDERS } from "../src/remy/facts.js";

export function buildKnowledge() {
  const text = fs.readFileSync(new URL("../remy/knowledge.md", import.meta.url), "utf8").trim();
  return text.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!(key in PLACEHOLDERS)) throw new Error(`Unknown price placeholder: ${key}`);
    return PLACEHOLDERS[key];
  });
}
export const render = () => `// Generated from remy/knowledge.md by "npm run build:remy". Do not edit.\nexport const KNOWLEDGE = ${JSON.stringify(buildKnowledge())};\n`;

export function renderWidget() {
  const root = new URL("../", import.meta.url);
  const svg = (name) => "data:image/svg+xml," + encodeURIComponent(fs.readFileSync(new URL(`public-remy/remy/${name}.svg`, root), "utf8"));
  return fs.readFileSync(new URL("remy/widget.src.js", root), "utf8").replace("__WAVE__", () => svg("remy-wave")).replace("__HEAD__", () => svg("remy-head"));
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split("/").pop())) {
  fs.writeFileSync(new URL("../src/remy/knowledge.js", import.meta.url), render());
  fs.writeFileSync(new URL("../public-remy/remy/widget.js", import.meta.url), renderWidget());
  console.log("Updated Remy's knowledge and widget");
}
