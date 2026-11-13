import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getProjects } from "@/lib/projects";
import SignOutButton from "./SignOutButton";
import DeleteButton from "./DeleteButton";
import { saveProject, deleteProject } from "./actions";

const field =
  "w-full rounded-lg border border-line bg-panel px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-brand/30";

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string; error?: string }>;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  const { edit, error } = await searchParams;
  const projects = await getProjects();
  const editing = edit ? projects.find((p) => p.id === edit) : undefined;

  return (
    <div>
      <div className="border-b border-line bg-ink text-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <span className="font-display">Admin</span>
          <SignOutButton />
        </div>
      </div>

      <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-8">
        {error && (
          <p role="alert" className="rounded-lg border border-crimson/60 bg-crimson/20 px-3 py-2 text-sm text-red-200">
            {error}
          </p>
        )}

        <div className="flex items-center justify-between">
          <h1 className="font-display text-4xl">Projects</h1>
          <Link
            href="/admin"
            className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-ink"
          >
            + Add
          </Link>
        </div>

        <ul className="space-y-3">
          {projects.length === 0 && (
            <li className="text-muted">No projects yet. Add your first one below.</li>
          )}
          {projects.map((p) => (
            <li
              key={p.id}
              className="flex items-center justify-between rounded-xl border border-line bg-panel p-4"
            >
              <div>
                <p className="font-display">{p.title}</p>
                {p.featured && (
                  <span className="text-xs text-brand-dark">Featured capstone</span>
                )}
              </div>
              <div className="flex items-center gap-3">
                <Link
                  href={`/admin?edit=${p.id}`}
                  className="text-sm text-brand-dark underline"
                >
                  Edit
                </Link>
                <form action={deleteProject}>
                  <input type="hidden" name="id" value={p.id} />
                  <DeleteButton />
                </form>
              </div>
            </li>
          ))}
        </ul>

        <section className="space-y-4 rounded-xl border border-line bg-panel p-4">
          <h2 className="font-display text-2xl">
            {editing ? "Edit project" : "Add project"}
          </h2>

          <form action={saveProject} key={editing?.id ?? "new"} className="space-y-4">
            <input type="hidden" name="id" defaultValue={editing?.id ?? ""} />
            <input type="hidden" name="existing_image_url" defaultValue={editing?.image_url ?? ""} />

            <div>
              <label htmlFor="title" className="mb-1 block text-sm">Title</label>
              <input id="title" name="title" required defaultValue={editing?.title ?? ""} className={field} />
            </div>
            <div>
              <label htmlFor="stack" className="mb-1 block text-sm">Stack (comma separated)</label>
              <input
                id="stack"
                name="stack"
                placeholder="Next.js, Supabase, Tailwind"
                defaultValue={editing?.stack?.join(", ") ?? ""}
                className={field}
              />
            </div>
            <div>
              <label htmlFor="description" className="mb-1 block text-sm">Description</label>
              <textarea
                id="description"
                name="description"
                rows={4}
                defaultValue={editing?.description ?? ""}
                className={field}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="live_url" className="mb-1 block text-sm">Live link</label>
                <input
                  id="live_url"
                  name="live_url"
                  type="url"
                  placeholder="https://"
                  defaultValue={editing?.live_url ?? ""}
                  className={field}
                />
              </div>
              <div>
                <label htmlFor="repo_url" className="mb-1 block text-sm">Repo link</label>
                <input
                  id="repo_url"
                  name="repo_url"
                  type="url"
                  placeholder="https://github.com/"
                  defaultValue={editing?.repo_url ?? ""}
                  className={field}
                />
              </div>
            </div>

            <div className="space-y-2 rounded-lg border border-dashed border-line bg-brand-tint p-3">
              <label htmlFor="image" className="mb-1 block text-sm font-medium">Project screenshot</label>
              <input
                id="image"
                name="image"
                type="file"
                accept="image/*"
                className="block w-full text-sm text-muted file:mr-3 file:rounded-md file:border-0 file:bg-brand file:px-3 file:py-2 file:text-sm file:font-medium file:text-ink"
              />
              <div>
                <label htmlFor="image_url" className="mb-1 block text-sm">Or paste image URL</label>
                <input
                  id="image_url"
                  name="image_url"
                  type="url"
                  placeholder="https://example.com/project.png"
                  defaultValue={editing?.image_url ?? ""}
                  className={field}
                />
              </div>
              {editing?.image_url && (
                <div className="pt-2">
                  <p className="mb-2 text-xs text-muted">Current screenshot</p>
                  <img src={editing.image_url} alt={editing.title} className="h-32 w-full rounded-lg object-cover" />
                </div>
              )}
            </div>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="featured"
                defaultChecked={editing?.featured ?? false}
                className="h-4 w-4 accent-brand"
              />
              Featured capstone
            </label>

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 rounded-lg bg-brand px-4 py-2.5 font-medium text-ink"
              >
                Save
              </button>
              {editing && (
                <Link
                  href="/admin"
                  className="rounded-lg border border-line px-4 py-2.5 text-center text-snow"
                >
                  Cancel
                </Link>
              )}
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
