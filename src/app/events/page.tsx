import type { Metadata } from "next";
import { PillarHub } from "@/components/pillars/PillarHub";
import { getArticlesByPillar, PILLAR_META } from "@/lib/pillars";
import { pageMetadata } from "@/lib/seo";

const pillar = PILLAR_META.events;
const description =
  "Tampa events and sports guides for Bucs, Lightning, Rays, Topgolf, and festivals. Check tickets, parking, bag rules, and 2027 dates before you book a night.";

export const metadata: Metadata = pageMetadata({
  title: "Tampa Events 2027: Sports, Shows, Tickets and Parking Tips",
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
