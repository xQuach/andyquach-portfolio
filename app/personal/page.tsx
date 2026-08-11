import type { Metadata } from "next";
import Link from "next/link";
import Story from "@/components/Story";
import PressCard from "@/components/PressCard";
import Figure from "@/components/Figure";
import Figs from "@/components/Figs";
import StravaEmbed from "@/components/StravaEmbed";
import Attainment8Chart from "@/components/charts/Attainment8Chart";
import VfpIncomeChart from "@/components/charts/VfpIncomeChart";

export const metadata: Metadata = {
  title: "Away from work",
  description:
    "School governor, chair of trustees at a London charity supporting the Vietnamese community, and training most mornings.",
  alternates: { canonical: "/personal" },
};

export default function PersonalPage() {
  return (
    <>
      <div className="shell page-head">
        <h1>Away from work</h1>
        <p>The other things that take up my time, and why.</p>
      </div>

      <div className="shell">
        <div className="projects">
          <Story
            name="School governor"
            org="Bishop Vesey’s Grammar School"
            background="/bg/school.jpg"
            lede="Governor at a 500-year-old state grammar school in Sutton Coldfield, as link governor for special educational needs and for university destinations."
          >
            <h3>The work</h3>
            <p>
              A link governor takes one area and goes deep on it, so the board hears something better than a summary.
              Mine are special educational needs and where pupils actually end up after school.
            </p>
            <p>
              For SEND that means testing whether needs are identified early enough and whether support reaches the
              pupils who need it, rather than accepting that provision exists. For destinations it means benchmarking
              outcomes against comparable schools rather than against the school’s own ambition, and turning that into
              decisions the board can act on.
            </p>

            <h3>Where the school stands</h3>
            <p>
              Ofsted inspected on 30 April and 1 May 2024 and judged the school <strong>Outstanding in every
              category</strong>, as it had at the previous inspection. On special educational needs the inspection found
              pupils’ needs are well identified, and that those pupils and their parents speak highly of the support
              they receive.
            </p>
            <p>
              Academic outcomes have kept improving over the same period. The school’s Attainment 8 score rose across
              each of the last three years while the national average stayed flat, and 75% of leavers go on to
              top-third universities, against 19% nationally.
            </p>

            <Figure caption="Attainment 8 score, Bishop Vesey’s Grammar School. Source: Department for Education, compare school performance. No national data was published for 2020 or 2021, when exams were cancelled.">
              <Attainment8Chart />
            </Figure>

            <PressCard
              href="https://reports.ofsted.gov.uk/provider/23/137988"
              outlet="Ofsted"
              logo="/press/ofsted.png"
              headline="Bishop Vesey’s Grammar School: Outstanding, inspected 30 April 2024"
              cta="Read the report →"
            />

            <Figs items={["Ofsted Outstanding", "Attainment 8: 77.1", "England average: 46.1", "75% to top-third universities"]} />
          </Story>

          <Story
            name="Chair of Trustees"
            org="Vietnamese Family Partnership"
            background="/bg/vfp.jpg"
            lede="Chairing the board of a London charity supporting the Vietnamese community, from language and heritage teaching to employment and health support."
          >
            <h3>What it does</h3>
            <p>
              Vietnamese Family Partnership, or Gia Đình Việt, is a grassroots charity based in Deptford. It helps people
              into training and employment, runs supplementary education for children and adults, supports health and
              wellbeing, and keeps Vietnamese language and heritage alive for a community that mostly arrived as
              refugees.
            </p>

            <h3>The role</h3>
            <p>
              I chair the board of trustees. Small charities rarely fail for lack of purpose; they fail on governance,
              funding cycles, and succession. Most of what a chair does is make sure the unglamorous parts hold, so the
              people doing the actual work can keep doing it.
            </p>
            <p>
              Income has more than doubled over the last five years, with the step change in the year to March 2024.
            </p>

            <Figure caption="Vietnamese Family Partnership total income, years ended 31 March. Source: annual accounts filed with the Charity Commission (no. 1183593).">
              <VfpIncomeChart />
            </Figure>

            <PressCard
              href="https://register-of-charities.charitycommission.gov.uk/charity-details/?regid=1183593&subid=0"
              outlet="Charity Commission"
              logo="/press/charity-commission.png"
              headline="Vietnamese Family Partnership (Gia Dinh Viet), registered charity 1183593"
              cta="See the register →"
            />

            <Figs items={["Charity no. 1183593", "£84,208 income, FY25", "Income more than doubled"]} />
          </Story>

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
