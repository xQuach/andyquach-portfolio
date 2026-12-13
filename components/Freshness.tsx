"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/**
 * "Updated 4 days ago", worked out in the reader's browser so it stays true
 * between deploys. Past `staleAfterDays` it flips to an overdue warning.
 * Before hydration it shows the plain date.
 */
export default function Freshness({
  updated,
  label,
  staleAfterDays,
}: {
  updated: string;
  label: string;
  staleAfterDays: number;
}) {
  const then = Date.parse(`${updated}T00:00:00Z`);
  const days = useSyncExternalStore<number | null>(
    noop,
    () => Math.max(0, Math.floor((Date.now() - then) / 86_400_000)),
    () => null,
  );

  const stale = days !== null && days > staleAfterDays;
  const ago =
    days === null ? null : days === 0 ? "today" : days === 1 ? "yesterday" : `${days} days ago`;

  return (
    <p className={`freshness${stale ? " is-stale" : ""}`}>
      <span className="live-dot" aria-hidden="true" />
      <span>
        Updated <time dateTime={updated}>{label}</time>
        {ago && <span className="freshness-ago"> · {ago}</span>}
      </span>
      {stale && <span className="freshness-flag">Overdue for an update</span>}
    </p>
  );
}
