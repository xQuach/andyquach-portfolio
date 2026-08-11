import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { POSTS, SUBSTACK_URL } from "@/content/writing";

const BOOKING = "https://cal.com/andy-quach/30min";

function postDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

const PERSONAL = [
  {
    label: "Endurance",
    text: "Hyrox, running, and cycling. I train most mornings, and I’m more consistent about it than I am about almost anything else.",
  },
  {
    label: "Governance",
    text: "School governor on a full governing board, as link governor for special educational needs and university destinations.",
  },
  {
    label: "Community",
    text: "Chair of trustees at a London charity supporting the Vietnamese community.",
  },
  {
    label: "Next",
    text: "Moving from London to Singapore this year, and rebuilding a life in a new market from scratch.",
  },
];

export default function Home() {
  return (
    <>
      <section className="shell hero">
        <div className="hero-inner">
          <div className="hero-text">
            <h1 className="hero-name">Andy Quach</h1>
            <p className="hero-role">Crypto, stablecoins, and payments</p>
            <p className="hero-line">I build the commercial engines behind crypto and payments businesses.</p>

            <div className="logos" aria-label="Previously">
              <img className="logo-img logo-kraken" src="/logos/kraken.svg" alt="Kraken" />
              <img className="logo-img logo-youlend" src="/logos/youlend.svg" alt="YouLend" />
              <img className="logo-img logo-ow" src="/logos/oliver-wyman.svg" alt="Oliver Wyman" />
            </div>

            <div className="actions">
              <a className="pill pill-solid" href={BOOKING} target="_blank" rel="noopener">
                Book a call
              </a>
              <a className="pill" href="https://www.linkedin.com/in/awquach/" target="_blank" rel="me noopener">
                LinkedIn
              </a>
              <a className="pill" href="https://x.com/AndyWQuach" target="_blank" rel="me noopener">
                X
              </a>
            </div>
          </div>

          <Image
            className="avatar"
            src="/andy.jpg"
            alt="Andy Quach"
            width={224}
            height={224}
            priority
            sizes="(max-width: 736px) 136px, 224px"
          />
        </div>
      </section>

      <section className="shell band">
        <div className="about">
          <h2>Hey, I’m Andy!</h2>
          <p>
            I’m a commercial and product leader in crypto and payments. I think technology should widen access to
            financial freedom, and I’ve spent my career building the businesses that do it.
          </p>
          <p>
            I run the UK for{" "}
            <a href="https://www.kraken.com" target="_blank" rel="noopener">
              Kraken
            </a>
            , a global crypto exchange, owning the P&amp;L and the payments strategy under it. We’ve doubled revenue,
            taken a peer-to-peer payments app into 160+ markets, and built sterling rails that actually clear with
            British banks. Before that I ran Europe for{" "}
            <a href="https://www.youlend.com" target="_blank" rel="noopener">
              YouLend
            </a>
            , the lending platform behind Amazon and Stripe, growing revenue past 100% year on year. I started at{" "}
            <a href="https://www.oliverwyman.com" target="_blank" rel="noopener">
              Oliver Wyman
            </a>
            , on diligence and value creation for private equity.
          </p>
          <p>Always glad to compare notes with operators, founders, and investors working on the same problems.</p>

          <div className="about-more actions">
            <Link className="pill" href="/work">
              See the work →
            </Link>
          </div>
        </div>
      </section>

      {POSTS.length > 0 && (
        <section className="shell band" id="writing">
          <p className="eyebrow">Writing</p>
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

      <section className="shell band" id="personal">
        <p className="eyebrow">Away from work</p>
        <div className="personal-grid">
          {PERSONAL.map((item) => (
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

      <section className="shell band">
        <div className="contact-inner">
          <div className="contact-copy">
            <h2>Get in touch</h2>
            <p>Building something at the edge of payments, crypto, or stablecoins? I read everything.</p>
          </div>
          <div className="actions">
            <a className="pill" href={BOOKING} target="_blank" rel="noopener">
              Book 30 min
            </a>
          </div>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
