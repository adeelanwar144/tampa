import type { Metadata } from "next";
import { PillarHub } from "@/components/pillars/PillarHub";
import { getArticlesByPillar, PILLAR_META } from "@/lib/pillars";
import { pageMetadata } from "@/lib/seo";

const pillar = PILLAR_META["things-to-do"];
const description =
  "Things to do in Tampa, from a Riverwalk walk to ZooTampa, the Straz, and Tampa Theatre. Open a guide for hours, parking, and the mix-ups that waste a day.";

export const metadata: Metadata = pageMetadata({
  title: "Things to Do in Tampa: Riverwalk, Zoo, Tickets and Tips",
  description,
  path: "/things-to-do",
});

export default function ThingsToDoPage() {
  return (
    <PillarHub
      title={pillar.title}
      dek={pillar.dek}
      path="/things-to-do"
      intro="These are the Tampa days I actually repeat: a Riverwalk walk, one ticketed stop, and a neighborhood that is easy to reach without a long drive. Open a guide for hours, parking, and the mix-ups that waste an afternoon."
      articles={getArticlesByPillar("things-to-do")}
    />
  );
}
