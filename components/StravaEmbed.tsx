/**
 * Strava's profile-card widget (strava.com/athletes/:id/activity-summary/:token)
 * now redirects anonymous viewers to a login page, and their current embed host
 * (strava-embeds.com) offers activity embeds only — no athlete endpoint. The
 * public profile itself is still open, so link to that until there is a working
 * embed, or until the stats come from Tredict instead.
 */
const PROFILE = "https://www.strava.com/athletes/24014345";

export default function StravaEmbed() {
  return (
    <div className="strava-embed actions">
      <a className="pill" href={PROFILE} target="_blank" rel="me noopener">
        Training log on Strava →
      </a>
    </div>
  );
}
