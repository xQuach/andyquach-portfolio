"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { POSTS } from "@/content/writing";
import { site } from "@/content/site";

const NAV = [
  { href: "/", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/projects", label: "Projects" },
  ...(POSTS.length > 0 ? [{ href: "/#writing", label: "Writing" }] : []),
];

export default function Masthead() {
  const pathname = usePathname();

  return (
    <header className="masthead">
      <div className="shell masthead-inner">
        <Link className="wordmark" href="/">
          Andy Quach
        </Link>
        <nav aria-label="Primary">
          {NAV.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={pathname === href || pathname.startsWith(`${href}/`) ? "current" : undefined}
              aria-current={pathname === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
          <a href={site.links.booking} target="_blank" rel="noopener">
            Book
          </a>
        </nav>
      </div>
    </header>
  );
}
