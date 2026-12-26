import type { Metadata } from "next";
import { PillarHub } from "@/components/pillars/PillarHub";
import { getArticlesByPillar, PILLAR_META } from "@/lib/pillars";
import { withSiteName } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

const pillar = PILLAR_META.events;
const description =
  "Sports and entertainment covers TPC Tampa Bay in Lutz, Topgolf, and Altitude in Drew Park. Open a guide for the hours and booking notes before you go.";

export const metadata: Metadata = pageMetadata({
  title: withSiteName(pillar.title),
  description,
  path: "/events",
});

export default function EventsPage() {
  return (
    <PillarHub
      title={pillar.title}
      dek={pillar.dek}
      path="/events"
      intro="Sports and entertainment in Tampa is split across stadiums, arenas, and a few activity venues. These guides cover tickets, parking, bag rules, and the names people mix up, including the Rays across the bay in St. Petersburg."
      articles={getArticlesByPillar("events")}
    />
  );
}
