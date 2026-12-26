import type { Metadata } from "next";
import { PillarHub } from "@/components/pillars/PillarHub";
import { getArticlesByPillar, PILLAR_META } from "@/lib/pillars";
import { withSiteName } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

const pillar = PILLAR_META["food-and-drink"];
const description =
  "Food guides: Ulele, The Pearl, both Yummy House spots, Yard House, Texas de Brazil, and Wright's Gourmet House. I wrote what to order and what to skip.";

export const metadata: Metadata = pageMetadata({
  title: withSiteName(pillar.title),
  description,
  path: "/food-and-drink",
});

export default function FoodAndDrinkPage() {
  return (
    <PillarHub
      title={pillar.title}
      dek={pillar.dek}
      path="/food-and-drink"
      intro="These food notes come from meals around Tampa, plus a few rooms I checked carefully when I could not sit down there myself. Each guide sticks to the address, the hours, and what is actually worth ordering."
      articles={getArticlesByPillar("food-and-drink")}
    />
  );
}
