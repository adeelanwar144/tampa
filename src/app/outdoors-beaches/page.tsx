import type { Metadata } from "next";
import { PillarHub } from "@/components/pillars/PillarHub";
import { getArticlesByPillar, PILLAR_META } from "@/lib/pillars";
import { withSiteName } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

const pillar = PILLAR_META["outdoors-beaches"];
const description =
  "Outdoors and beaches is for public parks and time on the water around Tampa. Park and water listings belong in the beaches and outdoors directory.";

export const metadata: Metadata = pageMetadata({
  title: withSiteName(pillar.title),
  description,
  path: "/outdoors-beaches",
});

export default function OutdoorsBeachesPage() {
  return (
    <PillarHub
      title={pillar.title}
      dek={pillar.dek}
      path="/outdoors-beaches"
      intro="Tampa's outdoor time is the Riverwalk, the bay beaches, and the parks, not a Gulf beach inside the city limits. These guides explain what the city actually has, where the sand is, and which nearby Gulf beaches are a separate trip."
      articles={getArticlesByPillar("outdoors-beaches")}
    />
  );
}
