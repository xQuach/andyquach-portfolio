/**
 * The public accountability page at /personal.
 *
 * To update it (a two-minute job):
 *   1. Change a goal's `status`, `progress.current` or `latest`.
 *   2. Add one line to the top of `log`.
 *   3. Set `updated` to today's date.
 * When a goal is finished, set its status to "done" and move it to `done`.
 *
 * The page shows how long ago `updated` was. Past `staleAfterDays` it says,
 * in public, that the page is overdue. That is the point.
 */

export type Status = "on-track" | "behind" | "not-started" | "done";

export type Goal = {
  /** Short area label, e.g. "Training". */
  area: string;
  title: string;
  /** One line on why it matters. */
  why: string;
  status: Status;
  /** ISO date or a plain phrase, e.g. "Dec 2027". */
  by: string;
  /** Optional numeric progress, shown as a bar. */
  progress?: { current: number; target: number; unit: string };
  /** The most recent honest note on how it is going. */
  latest: string;
};

export const now = {
  /** ISO date of the last review. Bump it every time you touch this file. */
  updated: "2026-12-13",
  /** After this many days without an update, the page says it is overdue. */
  staleAfterDays: 35,

  intro:
    "I keep this page public so I keep showing up. These are the things I’m working toward outside the day job, how each one is going, and a dated log of every update. If I fall behind, it says so here.",

  goals: [
    {
      area: "Training",
      title: "Go under 1:20 at Hyrox",
      why: "My London time was 1:27:19. Seven minutes is mostly running fitness and cleaner transitions.",
      status: "on-track",
      by: "Dec 2027",
      progress: { current: 0, target: 3, unit: "races in 2027" },
      latest: "Building the base: four runs and two strength sessions a week.",
    },
    {
      area: "Writing",
      title: "Publish one piece a month",
      why: "Writing is how I find out what I actually think about financial markets and stablecoins.",
      status: "not-started",
      by: "Dec 2027",
      progress: { current: 0, target: 12, unit: "posts" },
      latest: "First post drafted. Publishing in January.",
    },
    {
      area: "Singapore",
      title: "Meet one new person in Singapore fintech every week",
      why: "I moved in September 2026. A network here has to be built on purpose.",
      status: "on-track",
      by: "Dec 2027",
      progress: { current: 6, target: 50, unit: "coffees" },
      latest: "Six so far since the move.",
    },
    {
      area: "Reading",
      title: "Read 20 books",
      why: "Mostly history and markets, with at least a few that have nothing to do with work.",
      status: "not-started",
      by: "Dec 2027",
      progress: { current: 0, target: 20, unit: "books" },
      latest: "Starts 1 January.",
    },
  ] satisfies Goal[] as Goal[],

  /** Newest first. One line each. */
  log: [
    { date: "2026-12-13", text: "Started this page and set four goals for 2027." },
  ],

  /** Finished goals stay on the page. Newest first. `when` is free text. */
  done: [
    { title: "Moved from London to Singapore", when: "Sep 2026" },
    { title: "Finished Hyrox London in 1:27:19", when: "" },
  ] as { title: string; when: string }[],
};

export const STATUS_LABEL: Record<Status, string> = {
  "on-track": "On track",
  behind: "Behind",
  "not-started": "Not started",
  done: "Done",
};

export function formatDay(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
