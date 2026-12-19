import { gazetteData } from "@/data/gazette";
import { ThemeToggle } from "./ThemeToggle";

export function TopStrip() {
  return (
    <div className="rule-thin-bottom pb-2 pt-0.5">
      <div className="top-strip-grid text-[0.74rem] uppercase tracking-[0.12em]">
        <div className="font-bold text-ink">{gazetteData.edition.editionLabel}</div>
        <div className="top-strip-motto italic normal-case tracking-[0.03em] text-ink-muted text-[0.82rem] text-center">
          &ldquo;{gazetteData.edition.motto}&rdquo;
        </div>
        <div className="flex justify-end">
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
