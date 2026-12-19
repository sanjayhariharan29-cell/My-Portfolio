import Image from "next/image";
import type { ProjectPlate } from "@/types/gazette";

interface PressFigureProps {
  plate: ProjectPlate;
  priority?: boolean;
  sizes?: string;
}

/**
 * Newspaper-style printed figure wrapper using next/image with grayscale,
 * sepia, slight contrast, multiply blend, and a faint 4px halftone dot grid.
 */
export function PressFigure({
  plate,
  priority = false,
  sizes = "(max-width: 860px) 100vw, 680px",
}: PressFigureProps) {
  return (
    <figure className="m-0">
      <div className="halftone-frame">
        <Image
          src={plate.src}
          alt={plate.alt}
          width={plate.width}
          height={plate.height}
          priority={priority}
          sizes={sizes}
          className="printed-img"
        />
      </div>
      <figcaption className="mt-1.5 text-[0.76rem] italic leading-snug text-ink-muted">
        {plate.caption}
      </figcaption>
    </figure>
  );
}
