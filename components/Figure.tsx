import type { ReactNode } from "react";

export default function Figure({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="figure">
      {children}
      <figcaption className="figcaption">{caption}</figcaption>
    </figure>
  );
}
