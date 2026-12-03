export type Skill = {
  name: string;
  // for a skill that is not maybe like used in any project on my site 
  // Link to a repo, certificate or any link employer can open
  proof?: { label: string; href: string };
};
  
export type Stage = {
  title: string;
  blurb: string;
  skills: Skill[];
};

// Edit this list. Skills used in a project (by its stack tags in the admin page)
// link to the Projects page automatically.
export const stages: Stage[] = [
  {
    title: "Foundations",
    blurb: "Building pages that work on any screen.",
    skills: [{ name: "HTML" }, { name: "CSS" }, { name: "JavaScript" }],
  },
  {
    title: "Back-end basics",
    blurb: "Server-side logic and data.",
    skills: [{ name: "Python" }],
  },
  {
    title: "Full-stack apps",
    blurb: "Real apps with a login and a database.",
    skills: [
      { name: "React" },
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "Supabase" },
    ],
  },
];

// "Tailwind" and "Tailwind CSS" should count as the same skill.
const ALIASES: Record<string, string> = {
  tailwind: "tailwindcss",
  js: "javascript",
  ts: "typescript",
  reactjs: "react",
  next: "nextjs",
};

export function normalizeSkill(value: string) {
  const key = value.toLowerCase().replace(/[^a-z0-9#+]/g, "");
  return ALIASES[key] ?? key;
}

export function stackHasSkill(
  stack: string[] | null | undefined,
  skill: string
) {
  if (!stack) return false;
  const target = normalizeSkill(skill);
  return stack.some((s) => normalizeSkill(s) === target);
}
