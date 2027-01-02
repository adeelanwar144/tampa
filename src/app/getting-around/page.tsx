import type { Metadata } from "next";
import { PillarHub } from "@/components/pillars/PillarHub";
import { getArticlesByPillar, PILLAR_META } from "@/lib/pillars";
import { pageMetadata } from "@/lib/seo";

const pillar = PILLAR_META["getting-around"];
const description =
  "Getting around Tampa: TPA arrival, the city-limits map, car rental, and the drives people mix up. Check the route, parking, and timing before you set out.";

export const metadata: Metadata = pageMetadata({
  title: "Getting Around Tampa: TPA Airport, Map and Drive Tips Now",
  description,
  path: "/getting-around",
});

export default function GettingAroundPage() {
  return (
    <PillarHub
      title={pillar.title}
      dek={pillar.dek}
      path="/getting-around"
      intro="Tampa is easier once you know the airport layout, which map you are looking at, and how far the neighborhoods actually sit from each other. These guides cover arrival, the city map, and the drives people mix up with a shorter hop across the bay."
      articles={getArticlesByPillar("getting-around")}
    />
  );
}
