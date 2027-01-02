import type { Metadata } from "next";
import { PillarHub } from "@/components/pillars/PillarHub";
import { getArticlesByPillar, PILLAR_META } from "@/lib/pillars";
import { pageMetadata } from "@/lib/seo";

const pillar = PILLAR_META["outdoors-beaches"];
const description =
  "Tampa outdoors and beaches: the Riverwalk, four city bay beaches, and parks. See what the city actually has, plus where the nearby Gulf beaches really are.";

export const metadata: Metadata = pageMetadata({
  title: "Tampa Beaches and Outdoors: Riverwalk, Bay Parks and Tips",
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
