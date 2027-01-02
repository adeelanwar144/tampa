import type { Metadata } from "next";
import { PillarHub } from "@/components/pillars/PillarHub";
import { getArticlesByPillar, PILLAR_META } from "@/lib/pillars";
import { pageMetadata } from "@/lib/seo";

const pillar = PILLAR_META.shopping;
const description =
  "Shopping in Tampa means International Plaza, WestShore, and Hyde Park Village. Compare mall hours, addresses, and which centers sit outside the city first.";

export const metadata: Metadata = pageMetadata({
  title: "Shopping in Tampa Malls: Hours, Markets and Local Tips 2027",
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
