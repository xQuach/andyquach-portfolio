import type { Metadata } from "next";
import ProjectCards from "@/components/ProjectCards";

export const metadata: Metadata = {
  title: "Projects",
  description: "Side projects by Andy Quach: a Vietnamese phrase notebook for the phone, and a tool for choosing Vietnamese pronouns.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <div className="shell page-head">
        <h1>Side projects</h1>
        <p>Things I build on my own time, mostly because I needed them. Both of these came out of learning my parents’ language properly.</p>
      </div>
      <div className="shell band">
        <ProjectCards />
      </div>
    </>
  );
}
