/** Side projects, newest first. Drives /projects, the home page strip, the sitemap and /llms.txt. */
export const PROJECTS = [
  {
    slug: "so-tay",
    name: "Sổ tay tiếng Việt",
    english: "Vietnamese notebook",
    kind: "Phone app, private",
    text: "Hear a phrase, say it to your phone, and get tested on it later. I built it because four earlier attempts at learning vocabulary all failed at the same point.",
    action: "Try a five-word test",
  },
  {
    slug: "xung-ho",
    name: "Xưng hô",
    english: "Who am I to you?",
    kind: "Web tool, free to use",
    text: "Vietnamese has no neutral word for “you”. Say who you’re talking to and get the right pair of words, with three phrases to use straight away.",
    action: "Find the right words",
  },
] as const;
