import { Footer } from "@/components/Footer";
import { LeadStory } from "@/components/LeadStory";
import { Masthead } from "@/components/Masthead";
import { NoticeBand } from "@/components/NoticeBand";
import { StoryRow } from "@/components/StoryRow";

export default function HomePage() {
  return (
    <>
      <Masthead />
      <main id="main-content">
        <LeadStory />
        <StoryRow />
        <NoticeBand />
      </main>
      <Footer />
    </>
  );
}
