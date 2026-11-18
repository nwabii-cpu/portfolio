import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Project } from "@/lib/projects";
import { stackHasSkill } from "@/lib/skills";

export const dynamic = "force-dynamic";

async function getProjects(): Promise<Project[]> {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("projects")
      .select("id, slug, title, description, stack, live_url, repo_url, image_url, featured")
      .order("featured", { ascending: false })
      .order("title");
    return (data ?? []) as Project[];
  } catch {
    return [];
  }
}

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ skill?: string }>;
}) {
  const { skill } = await searchParams;
  const all = await getProjects();
  const projects = skill ? all.filter((p) => stackHasSkill(p.stack, skill)) : all;

  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-8">
      <h1 className="font-display text-4xl">Projects</h1>

      {skill && (
        <div className="flex items-center justify-between rounded-lg bg-brand-tint px-3 py-2 text-sm text-brand-dark">
          <span>
            Showing projects that use{" "}
            <strong className="font-medium">{skill}</strong>
          </span>
          <Link href="/projects" className="underline hover:text-white">
            Clear
          </Link>
        </div>
      )}

      {projects.length === 0 && (
        <p className="text-muted">
          {skill ? `No projects use ${skill} yet.` : "No projects yet."}
        </p>
      )}

      {projects.map((p) => (
        <article key={p.id} className="space-y-3 rounded-xl border border-line bg-panel p-4">
          {p.featured && (
            <span className="inline-block rounded-full bg-crimson px-3 py-1 text-xs text-white">
              Featured capstone
            </span>
          )}
          {p.image_url ? (
            <img src={p.image_url} alt={p.title} className="h-44 w-full rounded-lg object-cover" />
          ) : (
            <div className="flex h-36 items-center justify-center rounded-lg bg-brand-tint text-sm text-brand-dark">
              screenshot
            </div>
          )}
          <h2 className="font-display text-2xl">{p.title}</h2>
          {p.description && <p className="text-muted">{p.description}</p>}
          {p.stack && p.stack.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li
                  key={s}
                  className={`rounded-full px-3 py-1 text-xs ${
                    skill && stackHasSkill([s], skill)
                      ? "bg-brand font-medium text-ink"
                      : "bg-brand-tint text-brand-dark"
                  }`}
                >
                  {s}
                </li>
              ))}
            </ul>
          )}
          <div className="flex gap-4 text-sm">
            {p.live_url && (
              <a href={p.live_url} className="text-brand-dark underline">
                Live site ↗
              </a>
            )}
            {p.repo_url && (
              <a href={p.repo_url} className="text-brand-dark underline">
                Repo ↗
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
