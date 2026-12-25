/**
 * Which words to use for "I" and "you" in Northern Vietnamese.
 *
 * Pure data and logic, so scripts/check-xung-ho.mjs can test every combination.
 * Regional and family usage varies: `note` carries the main exceptions.
 */
export type Sex = "m" | "f";
export type Tone = "up" | "level" | "down" | "partner";
export type Answer = { me: string; you: string; tone: Tone; note: string };

type Rule = { id: string; label: string; answer: (me: Sex, them: Sex) => Answer };

const sib = (s: Sex) => (s === "m" ? "anh" : "chị");
const pick = (s: Sex, m: string, f: string) => (s === "m" ? m : f);

export const GROUPS: { id: string; label: string; rules: Rule[] }[] = [
  {
    id: "social",
    label: "Someone I’ve met",
    rules: [
      {
        id: "little-older",
        label: "A little older than me",
        answer: (_, them) => ({ me: "em", you: sib(them), tone: "up", note: "Even one year counts. This is the pair you’ll use most." }),
      },
      {
        id: "same-age",
        label: "About my age",
        answer: () => ({ me: "mình", you: "bạn", tone: "level", note: "Friendly and safe. Close friends in the North often switch to tớ (I) and cậu (you)." }),
      },
      {
        id: "little-younger",
        label: "A little younger than me",
        answer: (me) => ({ me: sib(me), you: "em", tone: "down", note: "If you’ve only just met, check their age before assuming you’re the older one." }),
      },
      {
        id: "cannot-tell",
        label: "I can’t tell their age",
        answer: (_, them) => ({ me: "em", you: sib(them), tone: "up", note: `Treating someone as slightly older is the polite guess. Then ask: “${pick(them, "Anh", "Chị")} sinh năm bao nhiêu ạ?” (What year were you born?)` }),
      },
      {
        id: "below-parents",
        label: "Younger than my parents",
        answer: (_, them) => ({ me: "cháu", you: pick(them, "chú", "cô"), tone: "up", note: "The comparison is with your parents’ age, not with yours." }),
      },
      {
        id: "above-parents",
        label: "Older than my parents",
        answer: () => ({ me: "cháu", you: "bác", tone: "up", note: "Bác works for men and women. It’s also the respectful choice if you’re unsure." }),
      },
      {
        id: "grandparents",
        label: "My grandparents’ generation",
        answer: (_, them) => ({ me: "cháu", you: pick(them, "ông", "bà"), tone: "up", note: "If they seem on the border, bác is less likely to make someone feel old." }),
      },
      {
        id: "child",
        label: "A child",
        answer: (me) => ({ me: pick(me, "chú", "cô"), you: "cháu", tone: "down", note: "If you’re older than the child’s parents, call yourself bác." }),
      },
    ],
  },
  {
    id: "work",
    label: "Work or school",
    rules: [
      {
        id: "senior",
        label: "A colleague older than me",
        answer: (_, them) => ({ me: "em", you: sib(them), tone: "up", note: "Age usually matters more than job title, though some offices go by rank." }),
      },
      {
        id: "formal",
        label: "A formal contact I don’t know well",
        answer: (_, them) => ({ me: "tôi", you: sib(them), tone: "level", note: "Tôi is correct and neutral, but it keeps a distance. Move to em once you know they’re older." }),
      },
      {
        id: "junior",
        label: "A colleague younger than me",
        answer: (me) => ({ me: sib(me), you: "em", tone: "down", note: "Normal and warm between colleagues, not a way of talking down." }),
      },
      {
        id: "teacher",
        label: "My teacher",
        answer: (_, them) => ({ me: "em", you: pick(them, "thầy", "cô"), tone: "up", note: "Used at school and university. Young children usually call themselves con." }),
      },
    ],
  },
  {
    id: "family",
    label: "Family",
    rules: [
      {
        id: "partner",
        label: "My husband, wife or partner",
        answer: (me, them) =>
          me === them
            ? { me: "em", you: sib(them), tone: "partner", note: "This assumes your partner is older. If you’re older, swap the two words." }
            : { me: pick(me, "anh", "em"), you: pick(them, "anh", "em"), tone: "partner", note: "Usual for couples whatever their ages, though some choose differently." },
      },
      {
        id: "parent",
        label: "My mother or father",
        answer: (_, them) => ({ me: "con", you: pick(them, "bố", "mẹ"), tone: "up", note: "Your partner’s parents are bố and mẹ too, normally once you’re married. In the South, bố is ba." }),
      },
      {
        id: "grandparent",
        label: "My grandmother or grandfather",
        answer: (_, them) => ({ me: "cháu", you: pick(them, "ông", "bà"), tone: "up", note: "Some families use con in place of cháu, especially further south." }),
      },
      {
        id: "older-sibling",
        label: "My older brother or sister",
        answer: (_, them) => ({ me: "em", you: sib(them), tone: "up", note: "Their husband or wife is anh or chị as well." }),
      },
      {
        id: "younger-sibling",
        label: "My younger brother or sister",
        answer: (me) => ({ me: sib(me), you: "em", tone: "down", note: "Em is the same for a brother or a sister." }),
      },
      {
        id: "parent-older-sibling",
        label: "My parent’s older sibling",
        answer: () => ({ me: "cháu", you: "bác", tone: "up", note: "In the North, bác covers both sides of the family, men and women." }),
      },
      {
        id: "father-younger-sibling",
        label: "My father’s younger sibling",
        answer: (_, them) => ({ me: "cháu", you: pick(them, "chú", "cô"), tone: "up", note: "Chú’s wife is thím. Cô’s husband is chú." }),
      },
      {
        id: "mother-younger-sibling",
        label: "My mother’s younger sibling",
        answer: (_, them) => ({ me: "cháu", you: pick(them, "cậu", "dì"), tone: "up", note: "Cậu’s wife is mợ. Dì’s husband is chú." }),
      },
      {
        id: "senior-cousin",
        label: "Cousin, from an older aunt or uncle",
        answer: (_, them) => ({ me: "em", you: sib(them), tone: "up", note: "“Older” means older than your own parent. That order decides, so this holds even if your cousin is younger than you." }),
      },
      {
        id: "junior-cousin",
        label: "Cousin, from a younger aunt or uncle",
        answer: (me) => ({ me: sib(me), you: "em", tone: "down", note: "“Younger” means younger than your own parent. That order decides, so this holds even if your cousin is older than you." }),
      },
      {
        id: "older-sibling-child",
        label: "My older brother’s child",
        answer: (me) => ({ me: pick(me, "chú", "cô"), you: "cháu", tone: "down", note: "For an older sister’s child, call yourself cậu if you’re a man or dì if you’re a woman." }),
      },
      {
        id: "younger-sibling-child",
        label: "My younger sibling’s child",
        answer: () => ({ me: "bác", you: "cháu", tone: "down", note: "Bác works whichever sibling it is, and whether you’re a man or a woman." }),
      },
      {
        id: "own-child",
        label: "My son or daughter",
        answer: (me) => ({ me: pick(me, "bố", "mẹ"), you: "con", tone: "down", note: "Con is the same for a son or a daughter." }),
      },
    ],
  },
];

const cap = (s: string) => s.charAt(0).toLocaleUpperCase("vi") + s.slice(1);

/** Three phrases that work with any pair. "ạ" marks respect; "nhé" keeps it friendly. */
export function phrases({ me, you, tone }: Answer) {
  const up = tone === "up";
  const hello = tone === "partner" ? `${cap(you)} ơi!` : up ? `${cap(me)} chào ${you} ạ.` : `Chào ${you}.`;
  return [
    { vi: hello, en: tone === "partner" ? "Hey, love!" : "Hello." },
    { vi: `${cap(you)} ăn cơm chưa${up ? " ạ" : ""}?`, en: "Have you eaten yet?" },
    { vi: `${cap(me)} cảm ơn ${you}${up ? " ạ" : me === "tôi" ? "" : " nhé"}.`, en: "Thank you." },
  ];
}
