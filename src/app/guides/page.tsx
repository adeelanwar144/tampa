import type { Metadata } from "next";
import { PillarHub } from "@/components/pillars/PillarHub";
import { getArticlesByPillar, PILLAR_META } from "@/lib/pillars";
import { pageMetadata } from "@/lib/seo";

const pillar = PILLAR_META.guides;
const description =
  "Tampa guides for Eastern Time, ZIP codes, hotels, and day-trip drives. Open one page when you need the fact, the address, or the mile count before you go.";

export const metadata: Metadata = pageMetadata({
  title: "Tampa Guides 2027: Time Zone, ZIP Codes, Hotels, Drives",
  description,
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <PillarHub
      title={pillar.title}
      dek={pillar.dek}
      path="/guides"
      intro="These are the practical Tampa notes I kept coming back to: ZIP codes, the time zone, hotels, and the day trips that start from the city. Each guide is written so you can check one fact without reading a travel essay."
      articles={getArticlesByPillar("guides")}
    />
  );
}
