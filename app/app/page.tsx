import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { getFeaturedProject } from "@/lib/projects";

export default async function Home() {
  const featured = await getFeaturedProject();
  const initials = site.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      <section className="bg-[radial-gradient(circle_at_50%_30%,#b51a2b_0%,#541a2e_38%,#161b2f_78%)] text-white">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-4 py-14 text-center">
          {site.photo ? (
            <Image
              src={site.photo}
              alt={`Photo of ${site.name}`}
              width={160}
              height={160}
              priority
              className="h-28 w-28 shrink-0 rounded-full border-2 border-brand object-cover sm:h-32 sm:w-32"
            />
          ) : (
            <div
              className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-brand font-display text-4xl text-ink sm:h-32 sm:w-32"
              aria-hidden="true"
            >
              {initials}
            </div>
          )}

          <div>
            <h1 className="font-display text-5xl sm:text-6xl">{site.name}</h1>
            <p className="mt-3 text-xs uppercase tracking-[0.15em] text-brand">{site.role}</p>
          </div>
          <p className="max-w-prose text-white/85">{site.intro}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/projects"
              className="btn btn-primary rounded-lg bg-brand px-5 py-2.5 text-center font-medium text-ink"
            >
              View projects
            </Link>
            <Link
              href="/contact"
              className="btn btn-outline rounded-lg border border-white/60 px-5 py-2.5 text-center"
            >
              Contact me
            </Link>
            <a
              href="/cv.pdf"
              download
              className="btn btn-outline rounded-lg border border-white/60 px-5 py-2.5 text-center"
            >
              Download CV
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-3xl space-y-4 px-4 py-8">
        <section className="rounded-xl border border-line bg-panel p-4">
          <h2 className="font-display text-2xl">Role that I&apos;m seeking</h2>
          <p className="mt-2 text-muted">{site.roleIWant}</p>
        </section>

        <section className="rounded-xl border border-line bg-panel p-4">
          <h2 className="font-display text-2xl">Featured project</h2>
          {featured?.image_url ? (
            <div className="mt-3 overflow-hidden rounded-lg border border-line bg-brand-tint">
              <img
                src={featured.image_url}
                alt={featured.title}
                className="h-52 w-full object-cover"
              />
            </div>
          ) : (
            <div className="mt-3 flex h-28 items-center justify-center rounded-lg bg-brand-tint text-sm text-brand-dark">
              screenshot of the featured project will appear here when I&apos;m done with my portfolio
            </div>
          )}
          {featured ? (
            <div className="mt-3 space-y-1">
              <p className="font-medium">{featured.title}</p>
              {featured.description && (
                <p className="text-muted">{featured.description}</p>
              )}
              <Link
                href="/projects"
                className="inline-block text-sm text-brand-dark underline"
              >
                See all projects →
              </Link>
            </div>
          ) : (
            <p className="mt-3 text-muted">
              capstone project will appear here when I&apos;m done with my portfolio
            </p>
          )}
        </section>
      </div>
    </>
  );
}
