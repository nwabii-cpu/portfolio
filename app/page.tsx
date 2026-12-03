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
              className="btn btn-primary rounded-lg bg-brand px-5 py-2.5 text-center font-medium text-ink"
            >
              Contact me
            </Link>
            <a
              href={site.CV}
              download="Monwabisi_Gasebone_CV.docx"
              className="btn btn-primary rounded-lg bg-brand px-5 py-2.5 text-center font-medium text-ink"
            >
              Download CV
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-4xl px-4 py-14">
        <section>
          <h2 className="font-display text-4xl sm:text-5xl">Role that I'm seeking ?</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted sm:text-xl">{site.roleIWant}</p>
        </section>

        <hr className="my-12 border-line sm:my-14" />

        <section>
          <h2 className="font-display text-4xl sm:text-5xl">Featured project</h2>
          {featured?.image_url ? (
            <div className="mt-5 overflow-hidden rounded-xl border border-line bg-ink">
              <div className="flex h-7 items-center gap-1.5 bg-line px-3" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-muted" />
                <span className="h-2.5 w-2.5 rounded-full bg-muted" />
                <span className="h-2.5 w-2.5 rounded-full bg-muted" />
                <span className="ml-3 h-3.5 w-1/3 rounded-full bg-ink" />
              </div>
              <img
                src={featured.image_url}
                alt={featured.title}
                className="block h-auto w-full"
              />
            </div>
          ) : (
            <div className="mt-5 flex h-40 items-center justify-center rounded-xl bg-brand-tint px-4 text-center text-brand-dark">
              screenshot of the featured project will appear here when I'm done with my portfolio
            </div>
          )}
          {featured ? (
            <div className="mt-6">
              <p className="text-2xl font-semibold sm:text-3xl">{featured.title}</p>
              {(featured.summary || featured.description) && (
                <p className="mt-3 whitespace-pre-line text-lg leading-relaxed text-muted sm:text-xl">
                  {featured.summary || featured.description}
                </p>
              )}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {featured.live_url && (
                  <a
                    href={featured.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary rounded-lg bg-brand px-5 py-2.5 font-medium text-ink"
                  >
                    Live site ↗
                  </a>
                )}
                {featured.repo_url && (
                  <a
                    href={featured.repo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline rounded-lg border border-white/60 px-5 py-2.5"
                  >
                    Repo 
                  </a>
                )}
                <Link href="/projects" className="text-brand-dark underline sm:ml-2">
                  See all projects
                </Link>
              </div>
            </div>
          ) : (
            <p className="mt-5 text-lg text-muted">
              capstone project will appear here when I'm done with my portfolio
            </p>
          )}
        </section>
      </div>
    </>
  );
}
