import type { Metadata } from "next";
import { PillarHub } from "@/components/pillars/PillarHub";
import { getArticlesByPillar, PILLAR_META } from "@/lib/pillars";
import { withSiteName } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

const pillar = PILLAR_META.guides;
const description =
  "Practical notes I keep for Tampa: the time zone, which zip code to write down, the Westshore Marriott, Westin, and Edition, plus the drive to Naples.";

export const metadata: Metadata = pageMetadata({
  title: withSiteName(pillar.title),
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
