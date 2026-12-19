import Link from "next/link";
import { getLeadProject } from "@/data/gazette";
import { PressFigure } from "./PressFigure";
import { Sidebar } from "./Sidebar";

export function LeadStory() {
  const story = getLeadProject();

  return (
    <section aria-labelledby="lead-story-heading" className="rule-double-bottom py-6 md:py-7">
      <div className="lead-grid">
        {/* 2/3 Lead Story Column */}
        <article className="lead-main-col">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <p className="kicker m-0">{story.kicker}</p>
            {/* TODO: Confirm WeatherGPT status */}
            <span className="tech-chip uppercase text-[0.68rem] tracking-[0.08em] text-ink-muted">
              Status: {story.status}
            </span>
          </div>

          <h2
            id="lead-story-heading"
            className="font-headline font-black text-ink m-0 mb-3"
            style={{
              fontSize: "clamp(1.85rem, 3.6vw, 2.75rem)",
              lineHeight: 1.07,
              letterSpacing: "-0.015em",
            }}
          >
            <Link
              href={`/projects/${story.slug}`}
              className="text-ink no-underline hover:text-accent"
            >
              {story.headline}
            </Link>
          </h2>

          {/* Italic deck between hairline rules */}
          <p className="border-y border-rule py-2.5 my-3 font-headline italic text-[1.06rem] md:text-[1.12rem] leading-snug text-ink">
            {story.deck}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <p className="byline m-0">{story.byline}</p>
            <span className="text-[0.72rem] uppercase tracking-[0.08em] text-ink-muted">
              Sources: Open-Meteo &middot; NASA POWER/ERA5 &middot; IMD Bulletins
            </span>
          </div>

          <div className="mb-5">
            <PressFigure
              plate={story.plate}
              priority
              sizes="(max-width: 860px) 100vw, 760px"
            />
          </div>

          {/* Two-column justified body text with column rule */}
          <div className="lead-two-col text-[0.95rem] leading-[1.6] text-ink">
            {story.frontBody.map((paragraph, idx) => (
              <p
                key={idx}
                className={`gazette-prose ${idx === 0 ? "drop-cap" : ""}`}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Stack chips + inside page dispatch link */}
          <div className="mt-5 pt-3 border-t border-rule flex flex-wrap items-center justify-between gap-3">
            <ul className="flex flex-wrap gap-1.5 list-none p-0 m-0" aria-label="Technologies used">
              {story.stack.map((tech) => (
                <li key={tech} className="tech-chip">
                  {tech}
                </li>
              ))}
            </ul>
            <Link
              href={`/projects/${story.slug}`}
              className="text-[0.8rem] font-bold uppercase tracking-[0.09em] whitespace-nowrap"
            >
              Read full case study &rarr;
            </Link>
          </div>
        </article>

        {/* 1/3 Sidebar */}
        <div className="lead-sidebar-col">
          <Sidebar />
        </div>
      </div>
    </section>
  );
}
