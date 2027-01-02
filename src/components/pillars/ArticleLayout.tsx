import type { ReactNode } from "react";
import Image from "next/image";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { ArticleCard } from "@/components/pillars/ArticleCard";
import { RelatedCluster } from "@/components/pillars/RelatedCluster";
import { faqJsonLd, itemListJsonLd } from "@/components/pillars/ArticleMarkdown";
import { eventJsonLd } from "@/lib/event-dates";
import { articleDateModified, articleHref, getArticlesByPillar, PILLAR_META } from "@/lib/pillars";
import type { PillarArticle } from "@/types";
import { SITE_NAME, SITE_URL } from "@/config/site";
import { absoluteUrl, breadcrumbJsonLd, PUBLISHER_LOGO_URL } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import Link from "next/link";

export function ArticleLayout({
  article,
  children,
}: {
  article: PillarArticle;
  children: ReactNode;
}) {
  const pillar = PILLAR_META[article.pillar];
  const more = getArticlesByPillar(article.pillar)
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3);

  const modifiedAt = articleDateModified(article);
  const published = new Date(modifiedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.metaTitle || article.title,
    description: article.metaDescription || article.dek,
    datePublished: article.publishedAt,
    dateModified: modifiedAt,
    image: article.coverImage ? [absoluteUrl(article.coverImage)] : undefined,
    mainEntityOfPage: `${SITE_URL}${articleHref(article)}`,
    author: {
      "@type": "Person",
      name: "Ben Hayes",
      url: `${SITE_URL}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: PUBLISHER_LOGO_URL,
      },
    },
  };
  const crumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: pillar.title, path: pillar.href },
    { name: article.title, path: articleHref(article) },
  ]);
  const faqs = faqJsonLd(article.body);
  const itemList = itemListJsonLd(article.body, `${SITE_URL}${articleHref(article)}`);
  const eventLd = eventJsonLd(article);

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <JsonLd data={articleLd} />
      <JsonLd data={crumbs} />
      {eventLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventLd) }} />
      ) : null}
      {faqs ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqs) }} />
      ) : null}
      {itemList ? <JsonLd data={itemList} /> : null}
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: pillar.title, href: pillar.href },
          { label: article.title, href: `${pillar.href}/${article.slug}` },
        ]}
      />

      <p className="text-[12px] font-semibold uppercase tracking-wide text-gulf-700 mt-6">
        {article.plannerCategory}
      </p>
      <h1 className="font-display font-800 text-[38px] leading-tight text-gulf-900 mt-2 mb-3">
        {article.title}
      </h1>
      <p className="text-lg text-ink-600 mb-2">{article.dek}</p>
      <p className="text-sm text-ink-600 mb-6">
        By{" "}
        <Link href="/about" className="text-gulf-700 underline underline-offset-2">
          Ben Hayes
        </Link>{" "}
        · {article.updatedAt ? `Last updated ${published}` : published}
        {article.readTime ? ` · ${article.readTime}` : ""}
      </p>

      {article.coverImage ? (
        <figure className="mb-8">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[10px]">
            <Image
              src={article.coverImage}
              alt={article.coverAlt || article.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
              priority
              fetchPriority="high"
            />
          </div>
          {article.coverCredit ? (
            <figcaption className="mt-2 text-sm text-ink-600">{article.coverCredit}</figcaption>
          ) : null}
        </figure>
      ) : null}

      <div className="text-ink-600 leading-relaxed">{children}</div>

      <RelatedCluster slug={article.slug} />

      {more.length > 0 ? (
        <section className="mt-16 pt-10 border-t border-line">
          <h2 className="font-display font-700 text-[22px] text-gulf-900 mb-6">
            More from {pillar.title}
          </h2>
          <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
            {more.map((item) => (
              <ArticleCard key={item.slug} article={item} />
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
