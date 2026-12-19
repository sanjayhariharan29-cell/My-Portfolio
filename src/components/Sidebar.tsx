import { gazetteData } from "@/data/gazette";
import { AuthorPortrait } from "./AuthorPortrait";

export function Sidebar() {
  const { profile } = gazetteData;

  return (
    <aside aria-label="Author profile and internship notice" className="space-y-6">
      {/* The Author Box */}
      <section className="box-panel p-5">
        <p className="kicker mb-1.5">From the Newsroom</p>
        <h2 className="font-headline text-xl font-black leading-tight text-ink border-b border-rule pb-2 mb-3">
          The Author
        </h2>
        <div className="mb-3.5">
          {/* TODO: Replace pitch-black placeholder public/images/sanjay.jpg with Sanjay's photo */}
          <AuthorPortrait
            src={profile.portraitPath}
            alt={profile.portraitAlt}
            caption={profile.portraitCaption}
          />
        </div>
        <p className="text-[0.94rem] font-bold text-ink leading-snug">
          {profile.name}
        </p>
        <p className="text-[0.86rem] italic text-ink-muted mt-0.5 mb-3">
          {profile.degree} &middot; {profile.institution} ({profile.years})
          <br />
          CGPA {profile.cgpa} &middot; {profile.location}
        </p>
        <p className="gazette-prose text-[0.92rem] leading-relaxed text-ink mb-4">
          {profile.positioning}
        </p>
        <dl className="border-t border-rule pt-3 space-y-2 text-[0.82rem]">
          <div>
            <dt className="block font-bold uppercase tracking-[0.07em] text-[0.68rem] text-ink-muted">
              Mail
            </dt>
            <dd className="m-0">
              <a href={`mailto:${profile.email}`} className="break-words">
                {profile.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="block font-bold uppercase tracking-[0.07em] text-[0.68rem] text-ink-muted">
              GitHub
            </dt>
            <dd className="m-0">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="break-words"
              >
                {profile.githubLabel}
              </a>
            </dd>
          </div>
          <div>
            <dt className="block font-bold uppercase tracking-[0.07em] text-[0.68rem] text-ink-muted">
              LinkedIn
            </dt>
            <dd className="m-0">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap text-[0.79rem]"
              >
                {profile.linkedinLabel}
              </a>
            </dd>
          </div>
        </dl>
      </section>

      {/* Situations Wanted double-ruled box */}
      <section className="box-double p-5 text-center">
        <p className="kicker mb-1.5">Classified Advertisement</p>
        <h2 className="font-headline text-[1.35rem] font-black uppercase tracking-[0.02em] leading-tight text-ink border-y border-rule py-2 mb-3">
          Situations Wanted: Internship
        </h2>
        <p className="text-[0.92rem] leading-relaxed text-ink mb-3">
          {profile.seeking} Experienced across Python, Flask, FastAPI,
          PostgreSQL, React, and AI/ML pipelines with Gemini and RAG.
        </p>
        <p className="text-[0.78rem] uppercase tracking-[0.09em] text-ink-muted mb-4">
          {profile.location} &middot; Open to Remote &amp; On-Site
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5 text-[0.8rem]">
          <a
            href="#letters-to-the-editor"
            className="border border-rule px-3 py-1.5 font-bold uppercase tracking-[0.08em] text-ink no-underline hover:bg-ink hover:text-paper"
          >
            Write to Editor
          </a>
          {/* TODO: Replace public/Sanjay_Hariharan_Resume.pdf with final resume */}
          <a
            href={profile.resumePath}
            download
            className="border border-rule px-3 py-1.5 font-bold uppercase tracking-[0.08em] text-accent no-underline hover:bg-accent hover:text-paper"
          >
            Resume PDF
          </a>
        </div>
      </section>
    </aside>
  );
}
