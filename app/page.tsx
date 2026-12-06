import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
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
      <section className="shell hero">
        <div className="hero-inner">
          <div className="hero-text">
            <h1 className="hero-name">{site.name}</h1>
            <p className="hero-role">
              {site.focus} · {site.location.city}
            </p>
            <p className="hero-line">{site.headline}</p>

            <div className="actions">
              <a className="pill pill-solid" href={links.booking} target="_blank" rel="noopener">
                Book a call
              </a>
              <a className="pill" href={links.linkedin} target="_blank" rel="me noopener">
                LinkedIn
              </a>
              <a className="pill" href={links.x} target="_blank" rel="me noopener">
                X
              </a>
            </div>
          </div>

          <Image
            className="avatar"
            src="/andy.jpg"
            alt={site.name}
            width={224}
            height={224}
            priority
            sizes="(max-width: 736px) 136px, 224px"
          />
        </div>
      </section>

      <section className="shell band" id="now" aria-labelledby="now-label">
        <div className="now">
          <div className="now-head">
            <p className="eyebrow-plain" id="now-label">
              Now
            </p>
            <p className="now-date">
              Updated <time dateTime={site.updated}>{formatMonthYear(site.updated)}</time>
            </p>
          </div>
          <ul className="now-list">
            {site.now.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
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
                {item.image ? (
                  <Image src={item.image} alt="" fill sizes="(max-width: 736px) 100vw, 320px" />
                ) : (
                  <span className="work-media-word" aria-hidden="true">
                    {item.org}
                  </span>
                )}
              </div>
              <div className="work-body">
                <span className="work-meta">
                  {item.org} · {item.years}
                </span>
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
        <p className="work-earlier">
          Earlier at{" "}
          <a href={site.earlier.url} target="_blank" rel="noopener">
            {site.earlier.org}
          </a>
          , on {site.earlier.text}.
        </p>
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
                {item.logo ? <img src={item.logo} alt="" className="press-tile-logo" /> : null}
                {item.outlet}
              </span>
              <span className="press-tile-headline">{item.headline}</span>
              {item.date ? <span className="press-tile-date">{postDate(item.date)}</span> : null}
            </a>
          ))}
        </div>
      </section>

      <section className="shell band" aria-labelledby="about-heading">
        <div className="about">
          <h2 id="about-heading">Hey, I’m Andy!</h2>
          <p>
            I think technology should widen access to financial freedom, and I’ve spent my career building the
            businesses that do it: payment rails, lending products, and the commercial engines that make them grow.
          </p>
          <p>
            Today I lead the stablecoins product at{" "}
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
            , the lending platform behind Amazon and Stripe.
          </p>
          <p>Always glad to compare notes with operators, founders, and investors working on the same problems.</p>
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

      <section className="shell band" id="personal" aria-labelledby="personal-heading">
        <h2 className="section-title" id="personal-heading">
          Away from work
        </h2>
        <div className="photo-strip">
          {site.photos.map((photo) => (
            <figure className="photo" key={photo.src}>
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.w}
                height={photo.h}
                sizes="(max-width: 736px) 100vw, 320px"
              />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
        <div className="personal-grid">
          {site.personal.map((item) => (
            <div className="personal-item" key={item.label}>
              <span className="personal-label">{item.label}</span>
              <p className="personal-text">{item.text}</p>
            </div>
          ))}
        </div>
        <div className="about-more actions">
          <Link className="pill" href="/personal">
            See what I mean →
          </Link>
        </div>
      </section>

      <section className="shell band" id="contact">
        <div className="contact-inner">
          <div className="contact-copy">
            <h2>Get in touch</h2>
            <p>Building something at the edge of payments, stablecoins, or crypto? I read everything.</p>
          </div>
          <div className="actions">
            <a className="pill" href={links.booking} target="_blank" rel="noopener">
              Book 30 min
            </a>
          </div>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
