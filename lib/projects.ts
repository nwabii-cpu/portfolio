export type Project = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  stack: string[] | null;
  live_url: string | null;
  repo_url: string | null;
  featured: boolean;
};
