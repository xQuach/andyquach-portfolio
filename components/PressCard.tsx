type Props = {
  href: string;
  outlet: string;
  /** Short mark shown in the thumbnail panel; line breaks on spaces */
  thumb: string;
  headline: string;
  cta?: string;
};

export default function PressCard({ href, outlet, thumb, headline, cta = "Read more →" }: Props) {
  return (
    <a className="press-card" href={href} target="_blank" rel="noopener">
      <span className="press-thumb">
        {thumb.split(" ").map((word, i) => (
          <span key={i}>
            {word}
            <br />
          </span>
        ))}
      </span>
      <span className="press-body">
        <span className="press-outlet">{outlet}</span>
        <span className="press-headline">{headline}</span>
        <span className="press-link">{cta}</span>
      </span>
    </a>
  );
}
