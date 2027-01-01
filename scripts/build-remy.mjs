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
  const read = (name) => fs.readFileSync(new URL(`remy/${name}`, root), "utf8").trim();
  return fs.readFileSync(new URL("remy/widget.src.js", root), "utf8").replace('"__REMY_SVG__"', () => JSON.stringify(read("remy.svg"))).replace("__REMY_CSS__", () => read("remy.css"));
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split("/").pop())) {
  fs.writeFileSync(new URL("../src/remy/knowledge.js", import.meta.url), render());
  fs.writeFileSync(new URL("../public-remy/remy/widget.js", import.meta.url), renderWidget());
  console.log("Updated Remy's knowledge and widget");
}
