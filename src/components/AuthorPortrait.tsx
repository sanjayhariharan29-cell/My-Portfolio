"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";

interface AuthorPortraitProps {
  src: string;
  alt: string;
  caption: string;
  /** Render compact framing for inside-page author boxes */
  compact?: boolean;
}

const MAX_TILT_DEG = 6;

export function AuthorPortrait({
  src,
  alt,
  caption,
  compact = false,
}: AuthorPortraitProps) {
  const [showColor, setShowColor] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  function handleMouseMove(e: MouseEvent<HTMLButtonElement>) {
    if (reducedMotion || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width; // 0..1
    const y = (e.clientY - rect.top) / rect.height; // 0..1
    const rotateY = (x - 0.5) * 2 * MAX_TILT_DEG;
    const rotateX = (0.5 - y) * 2 * MAX_TILT_DEG;

    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (btnRef.current) {
        btnRef.current.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      }
    });
  }

  function handleMouseLeave() {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    if (btnRef.current) {
      btnRef.current.style.transform = "";
    }
  }

  const width = compact ? 320 : 480;
  const height = compact ? 400 : 600;

  return (
    <figure className={`m-0 ${compact ? "max-w-[200px]" : "w-full"}`}>
      <div className="author-portrait-perspective">
        <button
          ref={btnRef}
          type="button"
          data-color={showColor ? "true" : "false"}
          aria-pressed={showColor}
          aria-label={
            showColor
              ? `${alt} (showing original color photo). Activate to switch back to newsprint.`
              : `${alt} (showing newsprint print). Activate to cross-fade to original color.`
          }
          onClick={() => setShowColor((prev) => !prev)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="author-portrait-btn"
        >
          <span className="author-portrait-stage block">
            {/* Print-treated newsprint layer */}
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes={compact ? "200px" : "(max-width: 860px) 100vw, 320px"}
              className="author-portrait-layer author-portrait-print"
            />
            {/* Original color layer (cross-faded on click/tap) */}
            <Image
              src={src}
              alt=""
              aria-hidden="true"
              width={width}
              height={height}
              sizes={compact ? "200px" : "(max-width: 860px) 100vw, 320px"}
              className="author-portrait-layer author-portrait-color"
            />
            {/* 4px halftone dot grid overlay at 8% opacity */}
            <span className="author-portrait-halftone" aria-hidden="true" />
            {/* Paper grain overlay on top */}
            <span className="author-portrait-grain" aria-hidden="true" />
          </span>
        </button>
      </div>
      <figcaption className="mt-1.5 flex items-baseline justify-between gap-2 text-[0.76rem] italic leading-snug text-ink-muted">
        <span>{caption}</span>
        <span className="text-[0.68rem] not-italic uppercase tracking-[0.06em]">
          {showColor ? "Color" : "Print"}
        </span>
      </figcaption>
    </figure>
  );
}
