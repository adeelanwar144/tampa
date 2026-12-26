import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/pillars/ArticleCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { getNeighborhoodCounts, NEIGHBORHOODS } from "@/lib/listings";
import { getArticlesByCategory } from "@/lib/pillars";
import { neighborhoodSlug } from "@/data/neighborhoods";
import { withSiteName } from "@/config/site";
import { breadcrumbJsonLd, collectionJsonLd, pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

const description =
  "Neighborhood pages for Ybor, Hyde Park, Seminole Heights, Bayshore, Westshore, and the rest of Tampa. Each one lists the places I've grouped there.";

export const metadata: Metadata = pageMetadata({
  title: withSiteName("Neighborhoods"),
  description,
  path: "/neighborhoods",
});

function slugify(name: string) {
  return neighborhoodSlug(name);
}

export default async function NeighborhoodsPage() {
  const counts = await getNeighborhoodCounts();
  const guides = getArticlesByCategory("Neighborhoods & Areas");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <JsonLd
        data={collectionJsonLd({
          name: "Tampa neighborhoods",
          description,
          path: "/neighborhoods",
          items: NEIGHBORHOODS.map((name) => ({
            name,
            path: `/neighborhoods/${slugify(name)}`,
          })),
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Neighborhoods", path: "/neighborhoods" },
        ])}
      />
      <h1 className="font-display font-800 text-[38px] md:text-[52px] text-gulf-900 mb-3">
        Neighborhoods
      </h1>
      <p className="text-ink-600 mb-4 max-w-2xl leading-relaxed">
        Tampa is easier to use when you pick a neighborhood first. Ybor, Hyde Park, Seminole
        Heights, and downtown each have a different evening, and Westshore is the practical side
        near the airport. These pages group the places I have listed in each area.
      </p>
      <p className="text-ink-600 mb-10 max-w-2xl leading-relaxed">
        Some listings still sit outside a neighborhood boundary. If a page is thin, use the
        citywide directory and the neighborhood guides while the grouping catches up.
      </p>
      {guides.length > 0 ? (
        <section className="mb-12">
          <h2 className="font-display font-700 text-[22px] text-gulf-900 mb-5">Guides</h2>
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
            {guides.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </section>
      ) : null}
      <h2 className="font-display font-700 text-[22px] text-gulf-900 mb-5">Browse by area</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {NEIGHBORHOODS.map((n) => (
          <Link
            key={n}
            href={`/neighborhoods/${slugify(n)}`}
            className="group bg-white border border-line rounded-[var(--radius-card)] p-5 hover:border-gulf-500 hover:-translate-y-0.5 transition-hover"
          >
            <h2 className="font-display font-700 text-[18px] text-gulf-900 group-hover:text-gulf-700">
              {n}
            </h2>
            <p className="text-sm text-ink-600 mt-1">
              {counts[n] ?? 0} {(counts[n] ?? 0) === 1 ? "place" : "places"}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
