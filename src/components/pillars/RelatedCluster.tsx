import Link from "next/link";
import { getArticleBySlug } from "@/lib/pillars";
import type { PillarSlug } from "@/types";

const CLUSTERS: Array<{
  slugs: string[];
  pillar: Record<string, PillarSlug>;
  labels: Record<string, string>;
}> = [
  {
    slugs: ["tampa-zip-code", "tampa-usa-zip-code", "zip-code-hillsborough-tampa-fl"],
    pillar: {
      "tampa-zip-code": "guides",
      "tampa-usa-zip-code": "guides",
      "zip-code-hillsborough-tampa-fl": "guides",
    },
    labels: {
      "tampa-zip-code": "Tampa ZIP codes and sample addresses",
      "tampa-usa-zip-code": "How to write a Tampa mailing address",
      "zip-code-hillsborough-tampa-fl": "Hillsborough County ZIP codes on forms",
    },
  },
  {
    slugs: ["tampa-bay-rays", "tampa-rays-schedule", "tropicana-field"],
    pillar: {
      "tampa-bay-rays": "events",
      "tampa-rays-schedule": "events",
      "tropicana-field": "events",
    },
    labels: {
      "tampa-bay-rays": "Where the Rays play and how to go",
      "tampa-rays-schedule": "How to read the Rays schedule",
      "tropicana-field": "Tropicana Field gates, bags, and parking",
    },
  },
  {
    slugs: ["things-to-do-in-tampa", "tampa-attractions"],
    pillar: {
      "things-to-do-in-tampa": "things-to-do",
      "tampa-attractions": "things-to-do",
    },
    labels: {
      "things-to-do-in-tampa": "Favorite things to do in Tampa",
      "tampa-attractions": "Tampa attractions directory",
    },
  },
];

export function RelatedCluster({ slug }: { slug: string }) {
  const cluster = CLUSTERS.find((item) => item.slugs.includes(slug));
  if (!cluster) return null;
  const others = cluster.slugs.filter((item) => item !== slug);

  return (
    <aside className="mt-10 rounded-[var(--radius-card)] border border-line bg-white px-5 py-4">
      <h2 className="font-display font-700 text-[18px] text-gulf-900 mb-2">Related guides</h2>
      <ul className="space-y-2 text-sm text-ink-600">
        {others.map((item) => {
          const pillar = cluster.pillar[item];
          const article = getArticleBySlug(pillar, item);
          if (!article || article.status !== "published") return null;
          return (
            <li key={item}>
              <Link href={`/${pillar}/${item}`} className="text-gulf-700 underline underline-offset-2">
                {cluster.labels[item]}
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
