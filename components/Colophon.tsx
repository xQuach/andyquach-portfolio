import Link from "next/link";
import { POSTS, SUBSTACK_URL } from "@/content/writing";

export default function Colophon() {
  return (
    <footer className="shell colophon">
      <nav aria-label="Pages">
        <Link href="/">About</Link>
        <Link href="/work">Work</Link>
        <Link href="/personal">Personal</Link>
      </nav>
      <nav aria-label="Social">
        <a href="https://www.linkedin.com/in/awquach/" target="_blank" rel="me noopener">
          LinkedIn
        </a>
        <a href="https://x.com/AndyWQuach" target="_blank" rel="me noopener">
          X
        </a>
        {POSTS.length > 0 && (
          <a href={SUBSTACK_URL} target="_blank" rel="me noopener">
            Substack
          </a>
        )}
      </nav>
      <span>© {new Date().getFullYear()} Andy Quach · London</span>
    </footer>
  );
}
