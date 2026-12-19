import Link from "next/link";
import { Masthead } from "@/components/Masthead";

export default function NotFound() {
  return (
    <>
      <Masthead compact />
      <main id="main-content" className="py-16">
        <section className="box-double max-w-xl mx-auto p-8 text-center">
          <p className="kicker mb-2">Press Notice · Error 404</p>
          <h1 className="font-headline text-3xl font-black text-ink mb-3">
            Page Missing from This Edition
          </h1>
          <p className="text-[0.95rem] text-ink-muted mb-6">
            The requested dispatch could not be located in this volume of The
            Hariharan Gazette.
          </p>
          <Link
            href="/"
            className="inline-block border border-rule px-4 py-2 text-[0.8rem] font-bold uppercase tracking-[0.09em] text-ink no-underline hover:bg-ink hover:text-paper"
          >
            &larr; Return to Front Page
          </Link>
        </section>
      </main>
    </>
  );
}
