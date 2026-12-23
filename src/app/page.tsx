import { Hero } from "@/components/sections/Hero";
import { Presentation } from "@/components/sections/Presentation";
import { Stats } from "@/components/sections/Stats";
import { LevelsGrid } from "@/components/sections/LevelsGrid";
import { Proposal } from "@/components/sections/Proposal";
import { NewsList } from "@/components/sections/NewsList";
import { CallToAction } from "@/components/sections/CallToAction";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Presentation />
      <Stats />
      <LevelsGrid />
      <Proposal />
      <NewsList />
      <CallToAction />
    </>
  );
}