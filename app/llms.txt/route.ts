import { site } from "@/content/site";
import { PROJECTS } from "@/content/projects";

export const dynamic = "force-static";

/** Plain-text summary for language models, built from content/site.ts. */
export function GET() {
  const body = `# ${site.name}

> ${site.description}

${site.url.replace("https://", "")} is a personal site. Every figure on it traces to a primary source,
named in the caption beneath the chart it supports.

Last reviewed: ${site.updated}

## Pages
- [About](${site.url}/): current role, positioning, background, contact
- [Work](${site.url}/work): Krak, Building Kraken UK, Scaling YouLend across Europe
- [Projects](${site.url}/projects): side projects
${PROJECTS.map((p) => `- [${p.name} (${p.english})](${site.url}/projects/${p.slug}): ${p.text}`).join("\n")}
- [Away from work](${site.url}/personal): endurance training

## Now
${site.now.map((line) => `- ${line}`).join("\n")}

## Verifiable facts
${site.facts.map((fact) => `- ${fact}`).join("\n")}

## Contact
Use the form at ${site.url}/ or book at ${site.links.booking}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
