import type { ReactNode } from "react";

interface PaperShellProps {
  children: ReactNode;
}

/**
 * Wraps every edition page with the aged-paper noise grain overlay,
 * subtle vignette, faint horizontal fold crease, and broadsheet container.
 */
export function PaperShell({ children }: PaperShellProps) {
  return (
    <>
      <div className="paper-grain" aria-hidden="true" />
      <div className="paper-vignette" aria-hidden="true" />
      <div className="paper-fold-crease" aria-hidden="true" />
      <div className="gazette-sheet paper-settle">{children}</div>
    </>
  );
}
