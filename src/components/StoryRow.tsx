import { getSecondaryProjects } from "@/data/gazette";
import { StoryCard } from "./StoryCard";

export function StoryRow() {
  const stories = getSecondaryProjects();

  return (
    <section
      aria-label="Featured project dispatches"
      className="rule-double-bottom py-7"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-rule pb-2 mb-5">
        <h2 className="kicker m-0 text-ink">Special Project Dispatches</h2>
        <span className="text-[0.72rem] italic text-ink-muted">
          Click any headline for the inside-page case study
        </span>
      </div>

      <div className="story-row-grid">
        {stories.map((story) => (
          <StoryCard key={story.slug} story={story} />
        ))}
      </div>
    </section>
  );
}
