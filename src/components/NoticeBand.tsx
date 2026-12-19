import { gazetteData } from "@/data/gazette";

export function NoticeBand() {
  const { experience, skills, certifications, leadership } = gazetteData;

  return (
    <section
      aria-label="Employment notice, classified skills, and honours"
      className="rule-double-bottom py-7"
    >
      <div className="notice-band-grid">
        {/* 1. Employment Notice (Thiranex) */}
        <article className="box-panel p-5 flex flex-col">
          <p className="kicker m-0 mb-1">Public Ledger</p>
          <h2 className="font-headline text-[1.3rem] font-black uppercase tracking-[0.02em] leading-tight text-ink border-b border-rule pb-2 mb-3.5">
            Employment Notice
          </h2>
          {experience.map((job) => (
            <div key={`${job.company}-${job.period}`} className="space-y-2.5">
              <div>
                <h3 className="font-headline text-[1.06rem] font-bold leading-snug text-ink m-0">
                  {job.role}
                </h3>
                <p className="text-[0.84rem] italic text-ink-muted m-0 mt-0.5">
                  {job.company} &middot; {job.location} &middot; {job.period}
                </p>
              </div>
              <ul className="list-disc pl-4 space-y-1.5 text-[0.9rem] leading-[1.52] text-ink m-0">
                {job.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="border-t border-rule pt-3 mt-auto text-[0.84rem] text-ink-muted">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.11em] text-ink-muted m-0 mb-1">
              Education
            </p>
            <p className="m-0 text-ink">
              {gazetteData.profile.degree}, {gazetteData.profile.institution} (
              {gazetteData.profile.years}) &middot; CGPA{" "}
              {gazetteData.profile.cgpa}
            </p>
          </div>
        </article>

        {/* 2. Classifieds (Skills) */}
        <article className="box-panel p-5 flex flex-col">
          <p className="kicker m-0 mb-1">Tools &amp; Craft</p>
          <h2 className="font-headline text-[1.3rem] font-black uppercase tracking-[0.02em] leading-tight text-ink border-b border-rule pb-2 mb-3.5">
            Classifieds
          </h2>
          <dl className="space-y-3 m-0 text-[0.88rem] leading-[1.5]">
            {skills.map((group) => (
              <div
                key={group.category}
                className="border-b border-rule/30 pb-2.5 last:border-b-0 last:pb-0"
              >
                <dt className="text-[0.7rem] font-bold uppercase tracking-[0.11em] text-ink-muted mb-1">
                  {group.category}
                </dt>
                <dd className="m-0 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span key={skill} className="tech-chip">
                      {skill}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </article>

        {/* 3. Honours & Notices (Hackathons & Certifications) */}
        <article className="box-panel p-5 flex flex-col">
          <p className="kicker m-0 mb-1">Official Record</p>
          <h2 className="font-headline text-[1.3rem] font-black uppercase tracking-[0.02em] leading-tight text-ink border-b border-rule pb-2 mb-3.5">
            Honours &amp; Notices
          </h2>

          <div className="mb-4">
            <h3 className="text-[0.7rem] font-bold uppercase tracking-[0.11em] text-ink-muted m-0 mb-2">
              Leadership &amp; Hackathons
            </h3>
            <ul className="list-disc pl-4 space-y-1.5 text-[0.9rem] leading-[1.48] text-ink m-0">
              {leadership.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="border-t border-rule pt-3 mt-auto">
            <h3 className="text-[0.7rem] font-bold uppercase tracking-[0.11em] text-ink-muted m-0 mb-2">
              Certifications
            </h3>
            <ul className="list-disc pl-4 space-y-1 text-[0.88rem] leading-[1.46] text-ink m-0">
              {certifications.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
