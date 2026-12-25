import type { Metadata } from "next";
import Link from "next/link";
import PronounFinder from "@/components/PronounFinder";

export const metadata: Metadata = {
  title: "Vietnamese pronoun finder: who am I to you?",
  description:
    "Choose who you’re talking to and get the right Vietnamese words for “I” and “you”: em, anh, chị, cô, chú, bác and the rest, with phrases to use.",
  alternates: { canonical: "/projects/xung-ho" },
};

export default function XungHoPage() {
  return (
    <>
      <section className="pj-hero">
        <div className="shell">
          <h1>Who am I to you?</h1>
          <p className="pj-lede">
            Vietnamese has no neutral word for “you”. The right one depends on who’s speaking, and so does the word for
            “I”.
          </p>
          <PronounFinder />
        </div>
      </section>

      <div className="shell pj-story">
        <section>
          <h2>How it works</h2>
          <p>
            Most Vietnamese pronouns are family words. You treat a stranger as the relative they’d be at their age: an
            older sister, an uncle, a grandmother. Then you name yourself from their side, as a younger sibling or a
            grandchild.
          </p>
          <p>
            They do the same in reverse. If you call someone <span lang="vi">chị</span> and yourself{" "}
            <span lang="vi">em</span>, they’ll usually call you <span lang="vi">em</span> and themselves{" "}
            <span lang="vi">chị</span>.
          </p>
        </section>

        <section>
          <h2>If you’re stuck</h2>
          <ul>
            <li>
              <strong>Guess slightly older.</strong> It’s the more polite mistake.
            </li>
            <li>
              <strong>Ask.</strong> Asking someone’s birth year is normal, because people need it to talk to you.
            </li>
            <li>
              <strong>Follow their lead.</strong> If they call you <span lang="vi">em</span>, be <span lang="vi">em</span>.
            </li>
          </ul>
        </section>

        <section>
          <h2>Where this applies</h2>
          <p>
            These are Northern rules. Families, regions and offices differ, and Central and Southern usage changes several
            of the family words. If something here is wrong for yours, <Link href="/#contact">let me know</Link>.
          </p>
        </section>

        <div className="actions">
          <Link className="pill" href="/projects">
            ← All projects
          </Link>
          <Link className="pill" href="/projects/so-tay">
            Next: the notebook →
          </Link>
        </div>
      </div>
    </>
  );
}
