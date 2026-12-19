import Link from "next/link";
import type { ProjectStory } from "@/types/gazette";
import { PressFigure } from "./PressFigure";

interface StoryCardProps {
  story: ProjectStory;
}

export function StoryCard({ story }: StoryCardProps) {
  return (
    <article className="story-row-item">
      <p className="kicker m-0 mb-1.5">{story.kicker}</p>

      <h2 className="font-headline text-[1.42rem] font-black leading-[1.14] text-ink m-0 mb-2">
        <Link
          href={`/projects/${story.slug}`}
          className="text-ink no-underline hover:text-accent"
        >
          {story.headline}
        </Link>
      </h2>

      <p className="byline m-0 mb-3 border-b border-rule pb-2">{story.byline}</p>

      <div className="mb-3.5">
        <PressFigure
          plate={story.plate}
          sizes="(max-width: 860px) 100vw, 360px"
        />
      </div>

      <div className="space-y-2.5 text-[0.92rem] leading-[1.58] text-ink">
        {story.frontBody.map((paragraph, idx) => (
          <p key={idx} className="gazette-prose m-0">
            {paragraph}
          </p>
        ))}
      </div>

      <blockquote className="pull-quote">
        &ldquo;{story.pullQuote}&rdquo;
      </blockquote>

      <div className="mt-auto pt-3 border-t border-rule">
        <ul
          className="flex flex-wrap gap-1.5 list-none p-0 m-0 mb-3"
          aria-label={`Technologies used in ${story.headline}`}
        >
          {story.stack.map((tech) => (
            <li key={tech} className="tech-chip">
              {tech}
            </li>
          ))}
        </ul>
        <Link
          href={`/projects/${story.slug}`}
          className="text-[0.76rem] font-bold uppercase tracking-[0.09em]"
        >
          Read case study &rarr;
        </Link>
      </div>
    </article>
  );
}
