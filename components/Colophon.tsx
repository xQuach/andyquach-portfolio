import Link from "next/link";
import { POSTS, SUBSTACK_URL } from "@/content/writing";
import { site } from "@/content/site";

export default function Colophon() {
  return (
    <footer className="shell colophon">
      <nav aria-label="Pages">
        <Link href="/">About</Link>
        <Link href="/work">Work</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/personal">Personal</Link>
      </nav>
      <nav aria-label="Social">
        <a href={site.links.linkedin} target="_blank" rel="me noopener">
          LinkedIn
        </a>
        <a href={site.links.x} target="_blank" rel="me noopener">
          X
        </a>
        {POSTS.length > 0 && (
          <a href={SUBSTACK_URL} target="_blank" rel="me noopener">
            Substack
          </a>
        )}
      </nav>
      <span>
        © {new Date().getFullYear()} {site.name} · {site.location.city}
      </span>
    </footer>
  );
}
