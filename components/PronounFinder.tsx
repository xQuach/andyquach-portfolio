"use client";

import { useState } from "react";
import { GROUPS, phrases, type Sex } from "@/content/xung-ho";

function SexChoice({ name, legend, value, onChange }: { name: string; legend: string; value: Sex; onChange: (s: Sex) => void }) {
  return (
    <fieldset className="pf-sex">
      <legend>{legend}</legend>
      {(["m", "f"] as const).map((s) => (
        <label key={s}>
          <input type="radio" name={name} checked={value === s} onChange={() => onChange(s)} />
          <span>{s === "m" ? "a man" : "a woman"}</span>
        </label>
      ))}
    </fieldset>
  );
}

export default function PronounFinder() {
  const [me, setMe] = useState<Sex>("m");
  const [them, setThem] = useState<Sex>("f");
  const [ruleId, setRuleId] = useState("little-older");

  const rule = GROUPS.flatMap((g) => g.rules).find((r) => r.id === ruleId)!;
  const answer = rule.answer(me, them);

  return (
    <div className="pf">
      <div className="pf-form">
        <SexChoice name="me" legend="I’m" value={me} onChange={setMe} />
        <SexChoice name="them" legend="They’re" value={them} onChange={setThem} />
        <div className="pf-who">
          <label htmlFor="pf-rule">I’m talking to</label>
          <select id="pf-rule" value={ruleId} onChange={(e) => setRuleId(e.target.value)}>
            {GROUPS.map((g) => (
              <optgroup label={g.label} key={g.id}>
                {g.rules.map((r) => (
                  <option value={r.id} key={r.id}>
                    {r.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      </div>

      <div className="pf-result" aria-live="polite">
        <dl className="pf-pair">
          <div className="sign">
            <dt>Call yourself</dt>
            <dd lang="vi">{answer.me}</dd>
          </div>
          <div className="sign">
            <dt>Call them</dt>
            <dd lang="vi">{answer.you}</dd>
          </div>
        </dl>
        <p className="pf-note">{answer.note}</p>
        <ul className="pf-phrases">
          {phrases(answer).map((p) => (
            <li key={p.en}>
              <span lang="vi">{p.vi}</span>
              <span>{p.en}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
