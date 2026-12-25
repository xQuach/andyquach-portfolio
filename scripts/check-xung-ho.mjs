// Tests the pronoun finder's rules. Run: npm run check:xung-ho (Node 22.18+ reads TypeScript directly).
import assert from "node:assert/strict";
import { GROUPS, phrases } from "../content/xung-ho.ts";

const rules = GROUPS.flatMap((g) => g.rules);
const ask = (id, me, them) => {
  const a = rules.find((r) => r.id === id).answer(me, them);
  return `${a.me}-${a.you}`;
};
const WORDS = new Set("em anh chị mình bạn cháu chú cô bác ông bà tôi thầy con bố mẹ cậu dì".split(" "));

let n = 0;
for (const rule of rules)
  for (const me of ["m", "f"])
    for (const them of ["m", "f"]) {
      const a = rule.answer(me, them);
      assert(WORDS.has(a.me) && WORDS.has(a.you), `${rule.id}: ${a.me}/${a.you}`);
      assert.notEqual(a.me, a.you, rule.id);
      assert(a.note.length > 10, rule.id);
      const p = phrases(a);
      assert.equal(p.length, 3);
      for (const { vi } of p) assert.equal(vi.includes(" ạ"), a.tone === "up", vi);
      n++;
    }
assert.equal(new Set(rules.map((r) => r.id)).size, rules.length, "duplicate ids");

for (const [id, me, them, want] of [
  ["little-older", "m", "f", "em-chị"],
  ["little-younger", "f", "m", "chị-em"],
  ["below-parents", "m", "f", "cháu-cô"],
  ["above-parents", "m", "f", "cháu-bác"],
  ["partner", "m", "f", "anh-em"],
  ["partner", "f", "m", "em-anh"],
  ["partner", "f", "f", "em-chị"],
  ["father-younger-sibling", "m", "m", "cháu-chú"],
  ["mother-younger-sibling", "m", "m", "cháu-cậu"],
  ["mother-younger-sibling", "m", "f", "cháu-dì"],
  ["senior-cousin", "m", "m", "em-anh"],
  ["own-child", "f", "m", "mẹ-con"],
])
  assert.equal(ask(id, me, them), want, id);

assert.equal(phrases(rules[0].answer("m", "f"))[0].vi, "Em chào chị ạ.");
console.log(`xung-ho: ${rules.length} situations, ${n} combinations, all pass`);
