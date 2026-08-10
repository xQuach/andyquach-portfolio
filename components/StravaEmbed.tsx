export default function StravaEmbed() {
  return (
    <div className="strava-embed">
      <iframe
        title="Andy Quach on Strava"
        height={160}
        width={300}
        frameBorder={0}
        allowTransparency
        scrolling="no"
        loading="lazy"
        src="https://www.strava.com/athletes/24014345/activity-summary/9bb84546fd8320d940d6da84d5813d4e8dcd5fdb"
      />
    </div>
  );
}
