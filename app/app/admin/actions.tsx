"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

const STORAGE_BUCKET = "project-images";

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

async function uploadProjectImage(
  supabase: Awaited<ReturnType<typeof createClient>>,
  file: File | null,
): Promise<string | null> {
  if (!file || file.size === 0) return null;

  const safeName = `screenshots/${Date.now()}-${file.name
    .replace(/\s+/g, "-")
    .replace(/[^a-zA-Z0-9._-]/g, "-")
    .toLowerCase()}`;

  const { data, error } = await supabase.storage.from(STORAGE_BUCKET).upload(safeName, file, {
    cacheControl: "3600",
    upsert: true,
    contentType: file.type || "image/png",
  });

  if (error) {
    throw new Error(
      error.message.includes("Bucket not found")
        ? "Create a public Supabase Storage bucket named project-images to upload screenshots."
        : error.message,
    );
  }

  const { data: publicData } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(data.path);
  return publicData.publicUrl || null;
}

// Uses the service-role client when it is configured. If that key is missing
// (for example on Vercel), fall back to the signed-in session: your owner
// policies in Supabase still allow it, and the page no longer crashes.
function getDb(fallback: Awaited<ReturnType<typeof createClient>>) {
  try {
    return createAdminClient() as unknown as typeof fallback;
  } catch {
    return fallback;
  }
}

function fail(message: string): never {
  redirect(`/admin?error=${encodeURIComponent(message)}`);
}

export async function saveProject(formData: FormData) {
  const supabase = await createClient();
  const adminSupabase = getDb(supabase);
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const id = str(formData.get("id"));
  const title = str(formData.get("title"));
  if (!title) fail("Enter a title.");

  const pastedImageUrl = str(formData.get("image_url"));
  const existingImageUrl = str(formData.get("existing_image_url"));
  const uploadedImage = formData.get("image");
  let imageUrl = pastedImageUrl || existingImageUrl || null;

  try {
    if (uploadedImage instanceof File && uploadedImage.size > 0) {
      imageUrl = (await uploadProjectImage(adminSupabase, uploadedImage)) ?? pastedImageUrl ?? existingImageUrl ?? null;
    } else if (pastedImageUrl) {
      imageUrl = pastedImageUrl;
    }
  } catch (error) {
    fail(error instanceof Error ? error.message : "Could not upload screenshot.");
  }

  const row = {
    title,
    description: str(formData.get("description")) || null,
    stack: str(formData.get("stack"))
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    live_url: str(formData.get("live_url")) || null,
    repo_url: str(formData.get("repo_url")) || null,
    image_url: imageUrl,
    featured: formData.get("featured") === "on",
  };

  let savedId = id;
  let message: string | null = null;

  try {
    if (id) {
      const { error } = await adminSupabase.from("projects").update(row).eq("id", id);
      message = error?.message ?? null;
    } else {
      const { data, error } = await adminSupabase
        .from("projects")
        .insert({ ...row, slug: slugify(title) || `project-${Date.now()}` })
        .select("id")
        .single();
      message = error?.message ?? null;
      savedId = data?.id ?? "";
    }
  } catch (error) {
    message = error instanceof Error ? error.message : "Unknown database error";
  }

  if (message) {
    fail(
      message.includes("violates row-level security")
        ? "RLS is still blocking project saves. Recheck the Supabase projects table policies or add the service role key in this environment."
        : message,
    );
  }

  if (row.featured && savedId) {
    await adminSupabase.from("projects").update({ featured: false }).neq("id", savedId);
  }

  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/admin");
  redirect("/admin");
}

export async function deleteProject(formData: FormData) {
  const supabase = await createClient();
  const adminSupabase = getDb(supabase);
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const id = str(formData.get("id"));
  if (!id) fail("Missing project id.");

  const { error } = await adminSupabase.from("projects").delete().eq("id", id);
  if (error) fail(error.message);

  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/admin");
  redirect("/admin");
}