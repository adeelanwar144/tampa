import { BlogSlider } from "@/components/home/BlogSlider";
import { getArticlesByPillar, PILLAR_META, toArticleCard } from "@/lib/pillars";
import type { PillarSlug } from "@/types";

export function PillarRail({ pillar }: { pillar: PillarSlug }) {
  const meta = PILLAR_META[pillar];
  const pillarArticles = getArticlesByPillar(pillar);
  const pinned =
    pillar === "things-to-do"
      ? [
          ...pillarArticles.filter((article) => article.slug === "things-to-do-in-tampa"),
          ...pillarArticles.filter((article) => article.slug !== "things-to-do-in-tampa"),
        ]
      : pillarArticles;
  const stories = pinned.slice(0, 8).map(toArticleCard);
  if (stories.length < 2) return null;

  return (
    <BlogSlider
      title={meta.title}
      description={meta.dek}
      href={meta.href}
      articles={stories}
    />
  );
}
