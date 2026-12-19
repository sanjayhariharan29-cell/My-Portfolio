import Link from "next/link";
import { gazetteData } from "@/data/gazette";
import { TopStrip } from "./TopStrip";

interface MastheadProps {
  compact?: boolean;
}

export function Masthead({ compact = false }: MastheadProps) {
  const { title, volumeIssue, location, dateLabel, priceLabel } =
    gazetteData.edition;

  return (
    <header className="w-full">
      <TopStrip />

      <div className={compact ? "py-4 text-center" : "py-5 md:py-7 text-center"}>
        {compact ? (
          <Link
            href="/"
            className="masthead-title inline-block no-underline hover:text-accent"
            style={{ fontSize: "clamp(1.7rem, 4.8vw, 3rem)" }}
          >
            {title}
          </Link>
        ) : (
          <h1 className="masthead-title">{title}</h1>
        )}
      </div>

      <div className="rule-double-y py-2">
        <div className="dateline-grid text-[0.76rem] uppercase tracking-[0.11em] text-ink-muted">
          <div className="dateline-left text-left font-bold text-ink">
            {volumeIssue}
          </div>
          <div className="text-center">
            <span className="whitespace-nowrap">{location}</span>{" "}
            <span aria-hidden="true">&middot;</span>{" "}
            <span className="whitespace-nowrap">{dateLabel}</span>
          </div>
          <div className="dateline-right text-right italic normal-case tracking-[0.02em]">
            {priceLabel}
          </div>
        </div>
      </div>
    </header>
  );
}
