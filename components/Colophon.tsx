import Link from "next/link";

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
        <a href="mailto:andy@andyquach.com">Email</a>
      </nav>
      <span>© {new Date().getFullYear()} Andy Quach · London</span>
    </footer>
  );
}
