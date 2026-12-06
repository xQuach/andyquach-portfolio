import type { Metadata } from "next";
import Link from "next/link";
import Story from "@/components/Story";
import Image from "next/image";
import { site } from "@/content/site";
import Figs from "@/components/Figs";
import StravaEmbed from "@/components/StravaEmbed";

export const metadata: Metadata = {
  title: "Away from work",
  description:
    "Hyrox, running and cycling: training most mornings, and the races that come out of it.",
  alternates: { canonical: "/personal" },
};

export default function PersonalPage() {
  return (
    <>
      <div className="shell page-head">
        <h1>Away from work</h1>
        <p>Mostly training, and the races that come out of it.</p>
      </div>

      <div className="shell">
        <div className="projects">
          <Story
            name="Training"
            org="Endurance"
            background="/bg/training.jpg"
            lede="Hyrox, running, and cycling. I train most mornings, before anything else gets a say in the day."
          >
            <p>
              I like it for the same reason I like operating work. The feedback is honest, it accumulates slowly, and
              there is no way to talk your way past a session you didn’t do.
            </p>
            <div className="photo-strip">
              {site.photos.map((photo) => (
                <figure className="photo" key={photo.src}>
                  <Image src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} sizes="(max-width: 736px) 100vw, 320px" />
                  <figcaption>{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
            <Figs items={["Hyrox London: 1:27:19", "Singapore Half Marathon, Dec 2026"]} />
            <StravaEmbed />
          </Story>
        </div>
      </div>

      <div className="shell band" style={{ paddingTop: "2.5rem" }}>
        <div className="actions">
          <Link className="pill" href="/">
            ← Back
          </Link>
          <Link className="pill" href="/work">
            See the work →
          </Link>
        </div>
      </div>
    </>
  );
}
