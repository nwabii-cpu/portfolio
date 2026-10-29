import Image from "next/image";

import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function Home() {
  
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-6 py-16 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <div className="w-full max-w-3xl space-y-6 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
          Portfolio
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Monwabisi Gasebone
        </h1>
        <p className="mx-auto max-w-xl text-lg text-zinc-600 dark:text-zinc-300">
          Welcome to my portfolio. I am a passionate developer with a keen interest in building innovative and efficient solutions. Explore my projects, skills, and feel free to reach out for collaboration or inquiries.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="/contact"
            className="rounded-full bg-zinc-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Contact
          </a>
          <a
            href="/skills"
            className="rounded-full border border-zinc-300 px-5 py-3 text-sm font-medium text-zinc-900 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-900"
          >
            Skills
          </a>
          <a
            href="/projects"
            className="rounded-full border border-zinc-300 px-5 py-3 text-sm font-medium text-zinc-900 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-900"
          >
            Projects
          </a>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-6 text-left text-sm text-zinc-700 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
        </div>
      </div>
    </main>
  );
}
