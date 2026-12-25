import type { Metadata } from "next";
import Link from "next/link";
import WordTest from "@/components/WordTest";

export const metadata: Metadata = {
  title: "Sổ tay tiếng Việt",
  description:
    "A phone notebook for Vietnamese heard in real life: say a phrase, get a picture card, and be tested on it later. Try a five-word test.",
  alternates: { canonical: "/projects/so-tay" },
};

export default function SoTayPage() {
  return (
    <>
      <section className="pj-hero">
        <div className="shell pj-hero-inner">
          <div>
            <h1 lang="vi">Sổ tay tiếng Việt</h1>
            <p className="pj-lede">A notebook for the Vietnamese you hear in real life.</p>
            <p>
              Say a phrase to your phone and it becomes a card with a meaning, an example and a picture. Later, it tests
              you. Here’s a round to try.
            </p>
          </div>
          <WordTest />
        </div>
      </section>

      <div className="shell pj-story">
        <section>
          <h2>Why I made it</h2>
          <p>
            I grew up in Birmingham with Vietnamese parents, and my Vietnamese is good enough to chat and full of holes.
            I’d tried to fix that four times with lists and flashcards. Collecting words was never the problem. Each
            system died when the pile to review got long enough to avoid.
          </p>
          <p>So the design starts from the review.</p>
        </section>

        <section>
          <h2>What’s different</h2>
          <ul>
            <li>
              <strong>Ten cards at most.</strong> A round always ends, and the app never shows a backlog.
            </li>
            <li>
              <strong>My own phrases first.</strong> Something my family said last week beats a word from a list.
            </li>
            <li>
              <strong>No streaks.</strong> Missing a week costs nothing, so there’s nothing to dread about opening it.
            </li>
            <li>
              <strong>Talking counts.</strong> There’s a hands-free mode for spoken conversation, using the words I’m
              learning.
            </li>
          </ul>
        </section>

        <section>
          <h2>What was hard</h2>
          <p>
            Vietnamese typed without tone marks is ambiguous, and a single AI model will confidently invent a meaning. So
            two models read each phrase separately. When they disagree, the app asks me which one I heard.
          </p>
          <p>They can still agree on something wrong, which is why every card can be edited.</p>
        </section>

        <section>
          <h2>Where it stands</h2>
          <p>
            I built it in December 2026 and use it myself. It’s private for now, because it holds my own phrases. If you’re
            learning Vietnamese and would use something like this, <Link href="/#contact">tell me</Link>.
          </p>
        </section>

        <div className="actions">
          <Link className="pill" href="/projects">
            ← All projects
          </Link>
          <Link className="pill" href="/projects/xung-ho">
            Next: who am I to you? →
          </Link>
        </div>
      </div>
    </>
  );
}
