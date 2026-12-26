import type { Metadata } from "next";
import { PillarHub } from "@/components/pillars/PillarHub";
import { getArticlesByPillar, PILLAR_META } from "@/lib/pillars";
import { withSiteName } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

const pillar = PILLAR_META.shopping;
const description =
  "Shopping is my section for stores and markets around Tampa. The shopping directory lists the shops, from grocery stores to the everyday stops.";

export const metadata: Metadata = pageMetadata({
  title: withSiteName(pillar.title),
  description,
  path: "/shopping",
});

export default function ShoppingPage() {
  return (
    <PillarHub
      title={pillar.title}
      dek={pillar.dek}
      path="/shopping"
      intro="Shopping in Tampa is split between the big malls, the neighborhood markets, and a few districts that people lump together. These guides cover International Plaza, the flea-market mix-up, and the shopping centers that are not actually in the city."
      articles={getArticlesByPillar("shopping")}
    />
  );
}
