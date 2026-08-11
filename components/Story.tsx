import type { ReactNode } from "react";

type Props = {
  name: string;
  org: string;
  lede: ReactNode;
  /** Path under /public, e.g. "/bg/krak.jpg" */
  background?: string;
  children: ReactNode;
};

/**
 * One expandable story. Uses native <details> so it works without JS
 * and stays keyboard accessible.
 */
export default function Story({ name, org, lede, background, children }: Props) {
  return (
    <details
      className="project"
      style={background ? ({ ["--bg-photo" as string]: `url(${background})` } as React.CSSProperties) : undefined}
    >
      <summary>
        <div className="project-head">
          <h2 className="project-name">{name}</h2>
          <span className="project-org">{org}</span>
        </div>
        <p>{lede}</p>
        <span className="project-toggle">
          <span className="label-closed">Read more</span>
          <span className="label-open">Close</span>
        </span>
      </summary>
      <div className="project-body">{children}</div>
    </details>
  );
}
