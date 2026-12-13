import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { now, STATUS_LABEL, formatDay } from "@/content/now";
import Freshness from "@/components/Freshness";
import StravaEmbed from "@/components/StravaEmbed";

const title = "Now: what I’m working toward";
const description =
  "The goals I’ve committed to in public, how each one is going, and a dated log of updates. Plus training, races and photos.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/personal" },
  openGraph: {
    title: `${title} · Andy Quach`,
    description,
    type: "website",
    locale: "en_GB",
    url: "/personal",
    siteName: "Andy Quach",
  },
  twitter: { card: "summary_large_image", title: `${title} · Andy Quach`, description },
};

export default function PersonalPage() {
  const active = now.goals.filter((g) => g.status !== "done");
  const counts = {
    onTrack: active.filter((g) => g.status === "on-track").length,
    behind: active.filter((g) => g.status === "behind").length,
  };

  return (
    <>
      <section className="now-hero">
        <div className="shell">
          <p className="hero-kicker">Andy Quach · Now</p>
          <h1>What I’m working toward</h1>
          <p className="now-intro">{now.intro}</p>
          <div className="now-meta">
            <Freshness updated={now.updated} label={formatDay(now.updated)} staleAfterDays={now.staleAfterDays} />
            <p className="now-tally">
              {active.length} goals · {counts.onTrack} on track
              {counts.behind > 0 && ` · ${counts.behind} behind`}
            </p>
          </div>
        </div>
      </section>

      <section className="shell band now-band" aria-labelledby="goals-heading">
        <h2 className="section-title" id="goals-heading">
          Goals
        </h2>
        <div className="goals">
          {active.map((goal) => {
            const pct = goal.progress
              ? Math.min(100, Math.round((goal.progress.current / goal.progress.target) * 100))
              : null;
            return (
              <article className="goal" key={goal.title}>
                <div className="goal-top">
                  <span className="goal-area">{goal.area}</span>
                  <span className={`status status-${goal.status}`}>{STATUS_LABEL[goal.status]}</span>
                </div>
                <h3>{goal.title}</h3>
                <p className="goal-why">{goal.why}</p>
                {goal.progress && (
                  <div className="goal-progress">
                    <div
                      className="bar"
                      role="progressbar"
                      aria-valuemin={0}
                      aria-valuemax={goal.progress.target}
                      aria-valuenow={goal.progress.current}
                      aria-label={`${goal.title}: ${goal.progress.current} of ${goal.progress.target} ${goal.progress.unit}`}
                    >
                      <span style={{ width: `${Math.max(pct ?? 0, 1.5)}%` }} />
                    </div>
                    <p>
                      <b>{goal.progress.current}</b> / {goal.progress.target} {goal.progress.unit}
                      <span className="goal-by">by {goal.by}</span>
                    </p>
                  </div>
                )}
                <p className="goal-latest">
                  <span>Latest</span> {goal.latest}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="shell band" aria-labelledby="log-heading">
        <div className="now-columns">
          <div>
            <h2 className="section-title" id="log-heading">
              Update log
            </h2>
            <ol className="log">
              {now.log.map((entry) => (
                <li key={`${entry.date}-${entry.text}`}>
                  <time dateTime={entry.date}>{formatDay(entry.date)}</time>
                  <p>{entry.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="section-title" id="done-heading">
              Done
            </h2>
            <ul className="done">
              {now.done.map((item) => (
                <li key={item.title}>
                  <span className="done-check" aria-hidden="true">
                    ✓
                  </span>
                  <span>{item.title}</span>
                  {item.when && <span className="done-when">{item.when}</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="shell band" aria-labelledby="away-heading">
        <h2 className="section-title" id="away-heading">
          Away from work
        </h2>
        <p className="away-text">
          Hyrox, running and cycling. I train most mornings, before anything else gets a say in the day. I like it for
          the same reason I like operating work: the feedback is honest, it accumulates slowly, and there is no way to
          talk your way past a session you didn’t do.
        </p>
        <div className="photo-strip">
          {site.photos.map((photo) => (
            <figure className="photo" key={photo.src}>
              <Image src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} sizes="(max-width: 736px) 100vw, 320px" />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
        <div className="actions">
          <StravaEmbed />
          <Link className="pill" href="/">
            ← About
          </Link>
          <Link className="pill" href="/work">
            See the work →
          </Link>
        </div>
      </section>
    </>
  );
}
