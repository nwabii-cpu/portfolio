"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

function str(v: FormDataEntryValue | null) {
  return typeof v === "string" ? v.trim() : "";
}

function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function fail(message: string): never {
  redirect(`/admin?error=${encodeURIComponent(message)}`);
}

export async function saveProject(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const id = str(formData.get("id"));
  const title = str(formData.get("title"));
  if (!title) fail("Enter a title.");

  const row = {
    title,
    description: str(formData.get("description")) || null,
    stack: str(formData.get("stack"))
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    live_url: str(formData.get("live_url")) || null,
    repo_url: str(formData.get("repo_url")) || null,
    featured: formData.get("featured") === "on",
  };

  let savedId = id;
  let message: string | null = null;

  if (id) {
    const { error } = await supabase.from("projects").update(row).eq("id", id);
    message = error?.message ?? null;
  } else {
    const { data, error } = await supabase
      .from("projects")
      .insert({ ...row, slug: slugify(title) || `project-${Date.now()}` })
      .select("id")
      .single();
    message = error?.message ?? null;
    savedId = data?.id ?? "";
  }

  if (message) fail(message);

  if (row.featured && savedId) {
    await supabase.from("projects").update({ featured: false }).neq("id", savedId);
  }

  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/admin");
  redirect("/admin");
}

export async function deleteProject(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const id = str(formData.get("id"));
  if (!id) fail("Missing project id.");

  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) fail(error.message);

  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/admin");
  redirect("/admin");
}