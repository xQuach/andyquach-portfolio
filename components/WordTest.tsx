"use client";

import { useRef, useState } from "react";

const CARDS = [
  { vi: "nước đến chân mới nhảy", ex: "Lúc nào cũng nước đến chân mới nhảy!", en: "to leave things to the last minute", note: "Literally “jump when the water reaches your feet”.", wrong: ["to go swimming on impulse", "to be afraid of deep water"] },
  { vi: "của rẻ là của ôi", ex: "Của rẻ là của ôi, đừng ham.", en: "you get what you pay for", note: "A proverb. The example adds “don’t be tempted”.", wrong: ["cheap food tastes best", "finders keepers"] },
  { vi: "có duyên", ex: "Chị ấy không xinh lắm nhưng rất có duyên.", en: "charming, engaging", note: "“She isn’t that pretty, but she’s very charming.”", wrong: ["unlucky in love", "hard-working"] },
  { vi: "nói phét", ex: "Anh ấy hay nói phét lắm, đừng tin.", en: "to tell tall tales", note: "Informal, and common in the North.", wrong: ["to speak softly", "to change the subject"] },
  { vi: "mất gốc", ex: "Bố mẹ sợ con cái mất gốc.", en: "to lose touch with your roots", note: "“Parents worry their children will lose their roots.”", wrong: ["to lose your job", "to forget where you parked"] },
];
/** Where the right answer sits on each card, fixed so the server and browser agree. */
const PLACE = [1, 0, 2, 1, 0];

export default function WordTest() {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [missed, setMissed] = useState<string[]>([]);
  const next = useRef<HTMLButtonElement>(null);
  const card = CARDS[i];

  function restart() {
    setI(0);
    setPicked(null);
    setMissed([]);
  }

  if (!card) {
    const right = CARDS.length - missed.length;
    return (
      <div className="wt">
        <div className="wt-card" role="status">
          <p className="wt-count">Round finished</p>
          <p className="wt-word">
            {right} of {CARDS.length} known
          </p>
          <p>
            {missed.length ? (
              <>
                In the app, these would come back for review: <strong lang="vi">{missed.join(", ")}</strong>.
              </>
            ) : (
              "In the app, all five would now leave the review pile."
            )}
          </p>
        </div>
        <button type="button" className="wt-next" onClick={restart}>
          Start again
        </button>
      </div>
    );
  }

  const options = [...card.wrong];
  options.splice(PLACE[i], 0, card.en);

  function choose(option: string) {
    if (picked) return;
    setPicked(option);
    if (option !== card.en) setMissed((m) => [...m, card.vi]);
    requestAnimationFrame(() => next.current?.focus({ preventScroll: true }));
  }

  return (
    <div className="wt">
      <div className="wt-card">
        <p className="wt-count">
          Word {i + 1} of {CARDS.length}
        </p>
        <p className="wt-word" lang="vi">
          {card.vi}
        </p>
        <p lang="vi">{card.ex}</p>
      </div>
      <div className="wt-options" role="group" aria-label="What does it mean?">
        {[...options, "Not sure"].map((option) => (
          <button
            type="button"
            key={option}
            aria-disabled={picked !== null}
            className={picked ? (option === card.en ? "is-right" : option === picked ? "is-wrong" : "is-idle") : undefined}
            onClick={() => choose(option)}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="wt-foot" aria-live="polite">
        {picked && (
          <>
            <p>
              <strong>{picked === card.en ? "Right." : `It means “${card.en}”.`}</strong> {card.note}
            </p>
            <button
              type="button"
              ref={next}
              className="wt-next"
              onClick={() => {
                setPicked(null);
                setI(i + 1);
              }}
            >
              {i + 1 < CARDS.length ? "Next word" : "Finish"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
