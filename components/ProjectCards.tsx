import Link from "next/link";
import { PROJECTS } from "@/content/projects";

export default function ProjectCards() {
  return (
    <div className="pj-grid">
      {PROJECTS.map((p) => (
        <Link className="pj-card" href={`/projects/${p.slug}`} key={p.slug}>
          <span className="pj-art">
            <span className="sign" lang="vi">
              {p.name}
            </span>
          </span>
          <span className="pj-body">
            <span className="pj-kind">
              {p.english} · {p.kind}
            </span>
            <span className="pj-text">{p.text}</span>
            <span className="pj-go">{p.action} →</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
