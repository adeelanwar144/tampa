import type { Metadata } from "next";
import { PillarHub } from "@/components/pillars/PillarHub";
import { getArticlesByPillar, PILLAR_META } from "@/lib/pillars";
import { withSiteName } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

const pillar = PILLAR_META["getting-around"];
const description =
  "Getting around Tampa: Tampa International Airport, reading the city map, and practical notes before you set out.";

export const metadata: Metadata = pageMetadata({
  title: withSiteName(pillar.title),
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
