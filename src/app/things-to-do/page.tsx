import type { Metadata } from "next";
import Link from "next/link";
import { PillarHub } from "@/components/pillars/PillarHub";
import { getArticlesByPillar, PILLAR_META } from "@/lib/pillars";
import { withSiteName } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

const pillar = PILLAR_META["things-to-do"];
const description =
  "Guides to Tampa days I actually repeat: the Riverwalk, a Saturday plan, the Straz, Tampa Theatre, and ZooTampa. Start with the full city list.";

export const metadata: Metadata = pageMetadata({
  title: withSiteName("Tampa activity guides"),
  description,
  path: "/things-to-do",
});

export default function ThingsToDoPage() {
  const articles = getArticlesByPillar("things-to-do");
  const featured = articles.find((article) => article.slug === "things-to-do-in-tampa");
  const rest = articles.filter((article) => article.slug !== "things-to-do-in-tampa");

  return (
    <PillarHub
      title="Tampa activity guides"
      dek={pillar.dek}
      path="/things-to-do"
      intro={
        <>
          Start with my guide to{" "}
          <Link
            href="/things-to-do/things-to-do-in-tampa"
            className="text-gulf-700 underline underline-offset-2"
          >
            things to do in Tampa
          </Link>
          . These other guides cover a Saturday, a family day, and the individual stops, with hours, parking, and the mix-ups that waste an afternoon.
        </>
      }
      featured={featured}
      articles={rest}
    />
  );
}
