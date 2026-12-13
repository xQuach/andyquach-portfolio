import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import AreaIcon from "@/components/AreaIcon";
import { POSTS, SUBSTACK_URL } from "@/content/writing";
import { site, formatMonthYear } from "@/content/site";

const { links } = site;

function postDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

function isExternal(href: string) {
  return href.startsWith("http");
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="shell hero-inner">
          <div className="hero-text">
            <p className="hero-kicker">
              {site.focus} <span aria-hidden="true">/</span> {site.location.city}
            </p>
            <h1 className="hero-name">{site.name}</h1>
            <p className="hero-line">{site.headline}</p>

            <div className="actions">
              <a className="pill pill-solid" href={links.booking} target="_blank" rel="noopener">
                Book a call
              </a>
              <a className="pill pill-ghost" href={links.cv} download="Andy Quach CV.pdf">
                Download CV
              </a>
              <a className="pill pill-ghost" href={links.linkedin} target="_blank" rel="me noopener">
                LinkedIn
              </a>
              <a className="pill pill-ghost" href={links.x} target="_blank" rel="me noopener">
                X
              </a>
            </div>
          </div>

          <figure className="hero-photo">
            <Image
              src={site.portrait.src}
              alt={site.portrait.alt}
              width={site.portrait.w}
              height={site.portrait.h}
              priority
              sizes="(max-width: 736px) 160px, 288px"
            />
          </figure>
        </div>

        <div className="shell">
          <div className="hero-now" id="now">
            <p className="hero-now-label">
              <span className="live-dot" aria-hidden="true" /> Now
              <time dateTime={site.updated}>{formatMonthYear(site.updated)}</time>
            </p>
            <ul>
              {site.now.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="shell band" aria-labelledby="areas-heading">
        <h2 className="section-title" id="areas-heading">
          What I work on
        </h2>
        <div className="areas">
          {site.areas.map((area) => (
            <div className="area" key={area.key}>
              <AreaIcon name={area.key} />
              <h3>{area.title}</h3>
              <p>{area.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell band" aria-labelledby="work-heading">
        <h2 className="section-title" id="work-heading">
          Selected work
        </h2>
        <div className="work-grid">
          {site.work.map((item) => (
            <article className="work-card" key={item.org}>
              <div className="work-media">
                {item.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="work-logo" src={item.logo} alt={item.org} />
                ) : (
                  <span className="work-logo-word">{item.org}</span>
                )}
                <span className="work-years">{item.years}</span>
              </div>
              <div className="work-body">
                <h3 className="work-title">{item.title}</h3>
                <p className="work-text">{item.text}</p>
                <ul className="work-links">
                  {item.links.map((link) => (
                    <li key={link.href}>
                      {isExternal(link.href) ? (
                        <a href={link.href} target="_blank" rel="noopener">
                          <span className="work-link-source">{link.source}</span>
                          {link.label} ↗
                        </a>
                      ) : (
                        <Link href={link.href}>
                          <span className="work-link-source">{link.source}</span>
                          {link.label} →
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <div className="about-more actions">
          <Link className="pill" href="/work">
            The full stories →
          </Link>
        </div>
      </section>

      <section className="shell band" id="press" aria-labelledby="press-heading">
        <h2 className="section-title" id="press-heading">
          In the news
        </h2>
        <div className="press-grid">
          {site.press.map((item) => (
            <a className="press-tile" key={item.href} href={item.href} target="_blank" rel="noopener">
              <span className="press-tile-outlet">
                {item.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.logo} alt="" className="press-tile-logo" />
                ) : (
                  <span className="press-tile-logo press-tile-initial" aria-hidden="true">
                    {item.outlet.charAt(0)}
                  </span>
                )}
                {item.outlet}
              </span>
              <span className="press-tile-headline">{item.headline}</span>
              <span className="press-tile-foot">
                {item.date ? postDate(item.date) : "Read the story"} <span aria-hidden="true">↗</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="shell band" aria-labelledby="about-heading">
        <div className="about-grid">
          <div className="about">
            <h2 id="about-heading">Hey, I’m Andy!</h2>
            <p>
              I think technology should widen access to financial freedom, and I’ve spent my career building the
              businesses that do it: payment rails, lending products, and the commercial engines that make them grow.
            </p>
            <p>
              Today I run product for financial markets and the platform at{" "}
              <a href={site.company.url} target="_blank" rel="noopener">
                {site.company.name}
              </a>{" "}
              in Singapore. Before that I ran the UK for{" "}
              <a href="https://www.kraken.com" target="_blank" rel="noopener">
                Kraken
              </a>
              , owning the P&amp;L and the payments strategy under it, and ran Europe for{" "}
              <a href="https://www.youlend.com" target="_blank" rel="noopener">
                YouLend
              </a>
              , the lending platform behind Amazon and Stripe. I started at{" "}
              <a href={site.earlier.url} target="_blank" rel="noopener">
                {site.earlier.org}
              </a>
              , on {site.earlier.text}.
            </p>
            <p>Always glad to compare notes with operators, founders, and investors working on the same problems.</p>
          </div>

          <ol className="path" aria-label="Career path">
            {site.path.map((step, i) => (
              <li className={`path-step${i === site.path.length - 1 ? " is-now" : ""}`} key={step.org}>
                <span className="path-years">
                  {step.years} · {step.place}
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="path-logo" src={step.logo} alt={step.org} />
                <span className="path-role">{step.role}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {POSTS.length > 0 && (
        <section className="shell band" id="writing" aria-labelledby="writing-heading">
          <h2 className="section-title" id="writing-heading">
            Writing
          </h2>
          <div className="writing-list">
            {POSTS.map((post) => (
              <a className="writing-item" key={post.url} href={post.url} target="_blank" rel="noopener">
                <span className="writing-date">{postDate(post.date)}</span>
                <span className="writing-body">
                  <span className="writing-title">{post.title}</span>
                  <span className="writing-blurb">{post.blurb}</span>
                </span>
              </a>
            ))}
          </div>
          <div className="about-more actions">
            <a className="pill" href={SUBSTACK_URL} target="_blank" rel="noopener">
              Subscribe on Substack →
            </a>
          </div>
        </section>
      )}

      <section className="contact" id="contact" aria-labelledby="contact-heading">
        <div className="shell contact-inner">
          <div className="contact-copy">
            <p className="hero-kicker">Get in touch</p>
            <h2 id="contact-heading">Building something in financial markets, payments, or stablecoins?</h2>
            <p>I read everything. The quickest route is a 30 minute call, or send a note and I’ll come back to you.</p>
            <div className="actions">
              <a className="pill pill-solid" href={links.booking} target="_blank" rel="noopener">
                Book 30 min
              </a>
              <a className="pill pill-ghost" href={links.cv} download="Andy Quach CV.pdf">
                Download CV
              </a>
              <a className="pill pill-ghost" href={links.linkedin} target="_blank" rel="me noopener">
                LinkedIn
              </a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
