"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { hasSupabaseConfig } from "@/lib/supabase/env";

const field =
  "w-full rounded-lg border border-line bg-panel px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-brand/30";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!hasSupabaseConfig) {
      setError("Supabase is not configured for this deployment yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.");
      setLoading(false);
      return;
    }

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      console.error("Sign-in error:", error.message);
      const msg = error.message.toLowerCase();
      setError(
        msg.includes("invalid login credentials")
          ? "Wrong email or password."
          : msg.includes("email not confirmed")
            ? "This user is not confirmed yet. Confirm it in Supabase (Authentication, Users)."
            : error.message
      );
      setLoading(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="bg-[radial-gradient(circle_at_50%_35%,#b51a2b_0%,#541a2e_34%,#161b2f_74%)]">
      <div className="mx-auto flex min-h-[75vh] max-w-3xl items-center justify-center px-4 py-10">
        <div className="w-full max-w-sm space-y-4 rounded-2xl border border-line bg-cream/90 p-6">
          <span className="block h-3 w-3 rounded-full bg-brand" aria-hidden="true" />
          <div className="space-y-1">
            <h1 className="font-display text-4xl">Welcome back</h1>
            <p className="text-sm text-muted">Owner access only.</p>
          </div>

          {error && (
            <p role="alert" className="rounded-md border border-red-400/40 bg-red-500/10 px-3 py-2 text-sm text-red-300">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="mb-1 block text-sm">
                Email
              </label>
              <input
                type="email"
                id="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={field}
              />
            </div>
            <div>
              <label htmlFor="password" className="mb-1 block text-sm">
                Password
              </label>
              <input
                type="password"
                id="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={field}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full rounded-lg bg-brand px-4 py-2.5 font-medium text-ink disabled:opacity-60"
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <Link href="/" className="block text-center text-sm text-brand-dark hover:underline">
            ← Back to site
          </Link>
        </div>
      </div>
    </div>
  );
}
