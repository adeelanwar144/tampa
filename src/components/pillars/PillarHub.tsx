import type { ReactNode } from "react";
import { ArticleCard } from "@/components/pillars/ArticleCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleHref } from "@/lib/pillars";
import { breadcrumbJsonLd, collectionJsonLd } from "@/lib/seo";
import type { PillarArticle } from "@/types";

export function PillarHub({
  title,
  dek,
  intro,
  path,
  articles,
  featured,
}: {
  title: string;
  dek: string;
  intro?: ReactNode;
  path: string;
  articles: PillarArticle[];
  featured?: PillarArticle;
}) {
  const groups = new Map<string, PillarArticle[]>();
  for (const article of articles) {
    const key = article.plannerCategory || title;
    const list = groups.get(key) ?? [];
    list.push(article);
    groups.set(key, list);
  }
  const grouped = [...groups.entries()];
  const showHeadings = grouped.length > 1;

  return (
    <>
      <JsonLd
        data={collectionJsonLd({
          name: title,
          description: dek,
          path,
          items: [...(featured ? [featured] : []), ...articles].map((article) => ({
            name: article.title,
            path: articleHref(article),
          })),
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: title, path },
        ])}
      />
      <section
        className="w-full pt-8 pb-10 md:pt-10 md:pb-12"
        style={{
          background: "linear-gradient(135deg, #08343C 0%, #0B5E6B 55%, #14707E 100%)",
        }}
      >
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <h1 className="font-display text-[34px] font-bold leading-[1.12] tracking-[-0.02em] text-white md:text-[44px]">
            {title}
          </h1>
          {dek ? (
            <p className="mx-auto mt-3 max-w-[640px] text-[16px] text-[#CFE4E6] md:text-[18px]">
              {dek}
            </p>
          ) : null}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {intro ? (
          <div className="mx-auto mb-10 max-w-3xl text-ink-600 leading-relaxed">{intro}</div>
        ) : null}
        {featured ? (
          <div className="mb-12">
            <h2 className="font-display font-700 text-[22px] text-gulf-900 mb-5">
              Things to do in Tampa
            </h2>
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
              <ArticleCard article={featured} />
            </div>
          </div>
        ) : null}
        {articles.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-ink-600">More soon.</p>
          </div>
        ) : showHeadings ? (
          <div className="space-y-12">
            {grouped.map(([category, items]) => (
              <div key={category}>
                <h2 className="font-display font-700 text-[22px] text-gulf-900 mb-5">{category}</h2>
                <div className="grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
                  {items.map((article) => (
                    <ArticleCard key={`${article.pillar}-${article.slug}`} article={article} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div>
            <h2 className="font-display font-700 text-[22px] text-gulf-900 mb-5">Guides</h2>
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
              {articles.map((article) => (
                <ArticleCard key={`${article.pillar}-${article.slug}`} article={article} />
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
