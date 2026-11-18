import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { stages, stackHasSkill } from "@/lib/skills";

export const dynamic = "force-dynamic";

async function getStacks(): Promise<string[][]> {
  try {
    const supabase = await createClient();
    const { data } = await supabase.from("projects").select("stack");
    return (data ?? []).map((row) => (row.stack as string[] | null) ?? []);
  } catch {
    return [];
  }
}

const chip =
  "inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1.5 text-sm";

export default async function SkillsPage() {
  const stacks = await getStacks();
  const dev = process.env.NODE_ENV !== "production";

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8">
      <div className="space-y-1">
        <h1 className="font-display text-4xl">Skills</h1>
        <p className="text-muted">
          How my skills grew, with proof at every step. Tap a skill to see
          where I used it.
        </p>
      </div>

      <ol className="ml-1.5 space-y-8 border-l-2 border-brand pl-6">
        {stages.map((stage, i) => (
          <li key={stage.title} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[31px] top-2 h-3 w-3 rounded-full bg-brand"
            />
            <h2 className="font-display text-2xl">
              {i + 1}. {stage.title}
            </h2>
            <p className="mt-1 text-sm text-muted">{stage.blurb}</p>

            <ul className="mt-3 flex flex-wrap gap-2">
              {stage.skills.map((skill) => {
                const count = stacks.filter((s) =>
                  stackHasSkill(s, skill.name)
                ).length;

                return (
                  <li key={skill.name}>
                    {count > 0 ? (
                      <Link
                        href={`/projects?skill=${encodeURIComponent(skill.name)}`}
                        className={`${chip} transition-colors hover:border-brand hover:bg-brand-tint`}
                      >
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-xs text-brand-dark">
                          {count} project{count === 1 ? "" : "s"}
                        </span>
                      </Link>
                    ) : skill.proof ? (
                      <a
                        href={skill.proof.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${chip} transition-colors hover:border-brand hover:bg-brand-tint`}
                      >
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-xs text-brand-dark">
                          {skill.proof.label} ↗
                        </span>
                      </a>
                    ) : (
                      <span className={`${chip} border-dashed text-muted`}>
                        <span>{skill.name}</span>
                        {dev && (
                          <span className="text-xs">
                            no proof yet, add a project
                          </span>
                        )}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
