type Props = {
  href: string;
  /** Publication name — also the logo's alt text */
  outlet: string;
  /** Logo path under /public/press */
  logo: string;
  headline: string;
  cta?: string;
};

export default function PressCard({ href, outlet, logo, headline, cta = "Read more →" }: Props) {
  return (
    <a className="press-card" href={href} target="_blank" rel="noopener">
      <span className="press-thumb">
        {/* Plain img: small, already-optimised assets in four formats, so the optimiser
            adds nothing. Not lazy — they live inside a collapsed <details>, where a
            zero-sized lazy image can fail to trigger its observer.
            eslint-disable-next-line @next/next/no-img-element */}
        <img className="press-logo" src={logo} alt={outlet} decoding="async" />
      </span>
      <span className="press-body">
        <span className="press-outlet">{outlet}</span>
        <span className="press-headline">{headline}</span>
        <span className="press-link">{cta}</span>
      </span>
    </a>
  );
}
