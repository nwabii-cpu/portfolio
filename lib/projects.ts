import { createClient } from "@/lib/supabase/server";

export type Project = {
  id: string;
  title: string;
  slug: string;
  summary: string | null;
  description: string | null;
  stack: string[] | null;
  live_url: string | null;
  repo_url: string | null;
  image_url: string | null;
  featured: boolean | null;
  sort_order: number | null;
  created_at: string;
};

export async function getProjects(): Promise<Project[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("projects")
    .select("*")
    .order("featured", { ascending: false })
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });
  return (data ?? []) as Project[];
}

// never throws, so the home page still loads if Supabase is unreachable 
export async function getFeaturedProject(): Promise<Project | null> {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("projects")
      .select("*")
      .eq("featured", true)
      .limit(1)
      .maybeSingle();
    return (data as Project | null) ?? null;
  } catch {
    return null;
  }
}
