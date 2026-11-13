// Edit this list: level is 0-100, evidence is a link to proof of the skill.
const skills = [
  { name: "React", level: 60, evidence: "/projects" },
  { name: "TypeScript", level: 45, evidence: "/projects" },
  { name: "Tailwind CSS", level: 55, evidence: "/projects" },
  { name: "Supabase", level: 35, evidence: "/projects" },
  { name: "Python", level: 50, evidence: "/projects" },
];

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-8">
      <h1 className="font-display text-4xl">Skills</h1>
      <p className="text-muted">Each skill links to evidence of my work.</p>

      <ul className="space-y-3">
        {skills.map((s) => (
          <li key={s.name} className="rounded-xl border border-line bg-panel p-4">
            <div className="flex items-center justify-between">
              <span className="font-display text-xl">{s.name}</span>
              <a href={s.evidence} className="text-sm text-brand-dark underline">
                Evidence ↗
              </a>
            </div>
            <div className="mt-3 h-1.5 rounded-full bg-brand-tint">
              <div className="h-1.5 rounded-full bg-brand" style={{ width: `${s.level}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
