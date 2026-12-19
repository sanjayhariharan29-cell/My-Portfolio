import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AuthorPortrait } from "@/components/AuthorPortrait";
import { Masthead } from "@/components/Masthead";
import { PressFigure } from "@/components/PressFigure";
import { gazetteData, getProjectBySlug } from "@/data/gazette";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return gazetteData.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Case Study Not Found" };
  }
  return {
    title: project.headline,
    description: project.summary,
    openGraph: {
      title: `${project.headline} | ${gazetteData.edition.title}`,
      description: project.summary,
      type: "article",
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const index = gazetteData.projects.findIndex((p) => p.slug === project.slug);
  const prevProject =
    gazetteData.projects[
      (index - 1 + gazetteData.projects.length) % gazetteData.projects.length
    ];
  const nextProject =
    gazetteData.projects[(index + 1) % gazetteData.projects.length];

  return (
    <>
      <Masthead compact />

      <main id="main-content" className="py-6">
        {/* Back navigation & edition page label */}
        <nav
          aria-label="Case study breadcrumb"
          className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-2.5 mb-6 text-[0.78rem]"
        >
          <Link
            href="/"
            className="font-bold uppercase tracking-[0.09em] no-underline hover:underline"
          >
            &larr; Return to Front Page
          </Link>
          <span className="uppercase tracking-[0.11em] text-ink-muted">
            {project.editionLabel}
          </span>
        </nav>

        <article>
          {/* Headline block */}
          <header className="mb-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <p className="kicker m-0">{project.kicker}</p>
              <span className="tech-chip uppercase text-[0.68rem] tracking-[0.08em] text-ink-muted">
                Status: {project.status}
              </span>
            </div>

            <h1
              className="font-headline font-black text-ink m-0 mb-3"
              style={{
                fontSize: "clamp(1.9rem, 4vw, 3rem)",
                lineHeight: 1.07,
                letterSpacing: "-0.015em",
              }}
            >
              {project.headline}
            </h1>

            <p className="border-y border-rule py-2.5 my-3 font-headline italic text-[1.12rem] leading-snug text-ink">
              {project.deck}
            </p>

            {/* Metadata strip */}
            <dl className="case-meta-grid border-b border-rule pb-3 m-0 text-[0.86rem]">
              <div>
                <dt className="text-[0.68rem] font-bold uppercase tracking-[0.1em] text-ink-muted">
                  Role
                </dt>
                <dd className="m-0 text-ink font-bold">{project.role}</dd>
              </div>
              <div>
                <dt className="text-[0.68rem] font-bold uppercase tracking-[0.1em] text-ink-muted">
                  Context
                </dt>
                <dd className="m-0 text-ink">{project.context}</dd>
              </div>
              <div>
                <dt className="text-[0.68rem] font-bold uppercase tracking-[0.1em] text-ink-muted">
                  Byline
                </dt>
                <dd className="m-0 italic text-ink-muted">{project.byline}</dd>
              </div>
            </dl>
          </header>

          {/* Editorial plate */}
          <div className="mb-7 max-w-4xl">
            <PressFigure
              plate={project.plate}
              priority
              sizes="(max-width: 860px) 100vw, 900px"
            />
          </div>

          {/* Main narrative + right column summary */}
          <div className="case-body-grid rule-double-bottom pb-8">
            <div className="case-main-col space-y-7">
              <section aria-labelledby="section-problem">
                <h2
                  id="section-problem"
                  className="font-headline text-2xl font-black text-ink border-b border-rule pb-1.5 mb-3"
                >
                  I. The Problem
                </h2>
                <div className="space-y-3 text-[0.98rem] leading-[1.65] text-ink">
                  {project.caseStudy.problem.map((p, idx) => (
                    <p
                      key={idx}
                      className={`gazette-prose m-0 ${idx === 0 ? "drop-cap" : ""}`}
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </section>

              <section aria-labelledby="section-approach">
                <h2
                  id="section-approach"
                  className="font-headline text-2xl font-black text-ink border-b border-rule pb-1.5 mb-3"
                >
                  II. The Approach
                </h2>
                <ul className="list-disc pl-5 space-y-2 text-[0.96rem] leading-[1.6] text-ink m-0">
                  {project.caseStudy.approach.map((item, idx) => (
                    <li key={idx} className="gazette-prose">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="section-built">
                <h2
                  id="section-built"
                  className="font-headline text-2xl font-black text-ink border-b border-rule pb-1.5 mb-3"
                >
                  III. What I Built
                </h2>
                <ul className="list-disc pl-5 space-y-2 text-[0.96rem] leading-[1.6] text-ink m-0">
                  {project.caseStudy.built.map((item, idx) => (
                    <li key={idx} className="gazette-prose">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <blockquote className="pull-quote text-[1.08rem]">
                &ldquo;{project.pullQuote}&rdquo;
              </blockquote>
            </div>

            <aside className="case-side-col space-y-6">
              <section className="box-panel p-5">
                <p className="kicker m-0 mb-1">Technical Ledger</p>
                <h2 className="font-headline text-xl font-black text-ink border-b border-rule pb-2 mb-3">
                  Stack
                </h2>
                <ul className="flex flex-wrap gap-1.5 list-none p-0 m-0">
                  {project.stack.map((tech) => (
                    <li key={tech} className="tech-chip">
                      {tech}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="box-double p-5">
                <p className="kicker m-0 mb-1">Edition Links</p>
                <h2 className="font-headline text-xl font-black text-ink border-b border-rule pb-2 mb-3">
                  Dispatches &amp; Links
                </h2>
                <ul className="space-y-2.5 list-none p-0 m-0 text-[0.88rem]">
                  {project.caseStudy.links.map((link) => (
                    <li
                      key={link.label}
                      className="border-b border-rule/30 pb-2 last:border-b-0 last:pb-0"
                    >
                      {link.todo ? (
                        <div>
                          {/* {link.todoNote} */}
                          <span className="font-bold text-ink">
                            {link.label}
                          </span>
                          <span className="block text-[0.76rem] italic text-ink-muted mt-0.5">
                            {link.todoNote ?? "TODO: replace placeholder link"}
                          </span>
                        </div>
                      ) : (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.label} &rarr;
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </section>

              {project.caseStudy.notes.length > 0 && (
                <section className="box-panel p-5">
                  <p className="kicker m-0 mb-1">Editorial Notes</p>
                  <h2 className="font-headline text-lg font-black text-ink border-b border-rule pb-2 mb-3">
                    Status &amp; Sources
                  </h2>
                  <ul className="list-disc pl-4 space-y-1.5 text-[0.86rem] leading-relaxed text-ink m-0">
                    {project.caseStudy.notes.map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                </section>
              )}

              <section className="box-panel p-5">
                <p className="kicker m-0 mb-1">Correspondent</p>
                <h2 className="font-headline text-lg font-black text-ink border-b border-rule pb-2 mb-3">
                  The Author
                </h2>
                <div className="mb-3">
                  <AuthorPortrait
                    src={gazetteData.profile.portraitPath}
                    alt={gazetteData.profile.portraitAlt}
                    caption={gazetteData.profile.portraitCaption}
                    compact
                  />
                </div>
                <p className="text-[0.86rem] text-ink m-0 font-bold">
                  {gazetteData.profile.name}
                </p>
                <p className="text-[0.8rem] italic text-ink-muted m-0 mt-0.5">
                  {gazetteData.profile.degree}, {gazetteData.profile.institution}
                </p>
              </section>
            </aside>
          </div>
        </article>

        {/* Previous / Next edition navigation */}
        <nav
          aria-label="Adjacent project case studies"
          className="grid gap-4 pt-6 md:grid-cols-2"
        >
          <div className="border border-rule bg-panel p-4">
            <p className="text-[0.68rem] uppercase tracking-[0.11em] text-ink-muted m-0 mb-1">
              &larr; Previous Dispatch
            </p>
            <Link
              href={`/projects/${prevProject.slug}`}
              className="font-headline text-[1.08rem] font-bold text-ink no-underline hover:text-accent"
            >
              {prevProject.headline}
            </Link>
          </div>
          <div className="border border-rule bg-panel p-4 md:text-right">
            <p className="text-[0.68rem] uppercase tracking-[0.11em] text-ink-muted m-0 mb-1">
              Next Dispatch &rarr;
            </p>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="font-headline text-[1.08rem] font-bold text-ink no-underline hover:text-accent"
            >
              {nextProject.headline}
            </Link>
          </div>
        </nav>
      </main>
    </>
  );
}
