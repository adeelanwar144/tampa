import type { Metadata } from "next";
import { PillarHub } from "@/components/pillars/PillarHub";
import { getArticlesByPillar, PILLAR_META } from "@/lib/pillars";
import { pageMetadata } from "@/lib/seo";

const pillar = PILLAR_META["food-and-drink"];
const description =
  "Tampa food and drink guides for Ulele, Yard House, Wright's Gourmet House, and more. Check hours, what to order, dress codes, and parking before you go out.";

export const metadata: Metadata = pageMetadata({
  title: "Tampa Food and Drink: Hours, Menus, Dress Codes and Tips",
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
