import { gazetteData } from "@/data/gazette";
import { ContactForm } from "./ContactForm";

export function Footer() {
  const { edition, profile } = gazetteData;

  return (
    <footer id="letters-to-the-editor" className="pt-7 pb-4">
      <div className="grid gap-8 md:grid-cols-12 pb-7 border-b border-rule">
        {/* Left: Correspondence Desk */}
        <div className="md:col-span-5">
          <p className="kicker m-0 mb-1">Correspondence Desk</p>
          <h2 className="font-headline text-[1.75rem] font-black leading-tight text-ink border-b border-rule pb-2 mb-3">
            Letters to the Editor
          </h2>
          <p className="gazette-prose text-[0.94rem] leading-relaxed text-ink mb-4">
            {profile.seeking} Reach out directly for AI/ML or software
            engineering roles, project discussions, or collaborations.
          </p>

          <dl className="space-y-2.5 text-[0.88rem] m-0 mb-5">
            <div>
              <dt className="text-[0.68rem] font-bold uppercase tracking-[0.11em] text-ink-muted">
                Email
              </dt>
              <dd className="m-0">
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </dd>
            </div>
            <div>
              <dt className="text-[0.68rem] font-bold uppercase tracking-[0.11em] text-ink-muted">
                GitHub
              </dt>
              <dd className="m-0">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {profile.githubLabel}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[0.68rem] font-bold uppercase tracking-[0.11em] text-ink-muted">
                LinkedIn
              </dt>
              <dd className="m-0">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {profile.linkedinLabel}
                </a>
              </dd>
            </div>
          </dl>

          {/* TODO: Replace public/Sanjay_Hariharan_Resume.pdf with final resume PDF */}
          <a
            href={profile.resumePath}
            download
            className="inline-block border border-rule bg-panel px-4 py-2 text-[0.76rem] font-bold uppercase tracking-[0.1em] text-ink no-underline hover:bg-ink hover:text-paper"
          >
            Download Resume (PDF)
          </a>
          <p className="text-[0.72rem] italic text-ink-muted mt-1.5 mb-0">
            TODO: Placeholder resume file &mdash; replace before publishing.
          </p>
        </div>

        {/* Right: Working Contact Form */}
        <div className="md:col-span-7 box-panel p-5">
          <p className="kicker m-0 mb-1">Direct Dispatch</p>
          <h3 className="font-headline text-xl font-black text-ink border-b border-rule pb-2 mb-4">
            Send a Letter
          </h3>
          <ContactForm />
        </div>
      </div>

      {/* Colophon */}
      <div className="pt-4 flex flex-wrap items-center justify-between gap-2 text-[0.75rem] text-ink-muted">
        <p className="m-0">
          &copy; 2026 {edition.title} &middot; {profile.name} &middot;{" "}
          {profile.location}
        </p>
        <p className="m-0 italic">
          Typeset in UnifrakturCook, Playfair Display &amp; Old Standard TT
        </p>
      </div>
    </footer>
  );
}
