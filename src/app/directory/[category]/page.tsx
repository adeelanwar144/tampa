import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { DirectoryBrowse, type DirectorySearchParams } from "@/components/directory/DirectoryBrowse";
import { JsonLd } from "@/components/seo/JsonLd";
import { CATEGORY_LABELS, getFilteredPlaces, getPlacesByCategory, isOpenNow } from "@/lib/listings";
import { breadcrumbJsonLd, collectionJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/config/site";
import {
  CATEGORY_SEO_LABEL,
  canonicalUrl,
  categoryMeta,
  filteredListingMeta,
  matchingPlaces,
  parsePage,
} from "@/lib/directory-seo";
import type { CategorySlug } from "@/types";

const VALID_CATEGORIES = Object.keys(CATEGORY_LABELS) as CategorySlug[];

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<DirectorySearchParams>;
}): Promise<Metadata> {
  const { category } = await params;
  const label = CATEGORY_LABELS[category as CategorySlug];
  if (!label) return {};
  const cat = category as CategorySlug;
  const sp = await searchParams;
  const page = parsePage(sp.page);
  const places = await getPlacesByCategory(cat);
  const filtered = Boolean(
    sp.neighborhood || sp.q || sp.open === "true" || (sp.sort && sp.sort !== "best-overall"),
  );
  const meta = filtered
    ? filteredListingMeta({
        label: CATEGORY_SEO_LABEL[cat],
        places: matchingPlaces(
          places,
          { neighborhood: sp.neighborhood, q: sp.q, open: sp.open === "true" },
          isOpenNow,
        ),
        page,
        neighborhood: sp.neighborhood,
        q: sp.q,
        open: sp.open === "true",
        sort: sp.sort,
      })
    : categoryMeta(cat, places, page);
  const canonical = filtered
    ? canonicalUrl(`/directory/${cat}`, sp, page)
    : page > 1
      ? `${SITE_URL}/directory/${cat}?page=${page}`
      : `${SITE_URL}/directory/${cat}`;
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical },
  };
}

export default async function DirectoryCategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<DirectorySearchParams>;
}) {
  const { category } = await params;
  if (!VALID_CATEGORIES.includes(category as CategorySlug)) notFound();

  const sp = await searchParams;
  if (sp.category) {
    const params = new URLSearchParams();
    if (sp.neighborhood) params.set("neighborhood", sp.neighborhood);
    if (sp.q) params.set("q", sp.q);
    if (sp.open === "true") params.set("open", "true");
    if (sp.sort && sp.sort !== "best-overall") params.set("sort", sp.sort);
    if (sp.page && sp.page !== "1") params.set("page", sp.page);
    const qs = params.toString();
    redirect(`/directory/${category}${qs ? `?${qs}` : ""}`);
  }
  const page = parsePage(sp.page);
  const result = await getFilteredPlaces({
    category: category as CategorySlug,
    neighborhood: sp.neighborhood,
    q: sp.q,
    open: sp.open === "true",
    page,
  });
  if (page > result.totalPages) notFound();

  const label = CATEGORY_LABELS[category as CategorySlug];
  return (
    <>
      <JsonLd
        data={collectionJsonLd({
          name: `${label} in Tampa`,
          description: `${label} listings in the Tampa directory.`,
          path: `/directory/${category}`,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Directory", path: "/directory" },
          { name: label, path: `/directory/${category}` },
        ])}
      />
      <DirectoryBrowse category={category as CategorySlug} searchParams={sp} />
    </>
  );
}
