import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { DirectoryBrowse, type DirectorySearchParams } from "@/components/directory/DirectoryBrowse";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/config/site";
import { CATEGORY_LABELS, getAllPlaces, getFilteredPlaces, isOpenNow } from "@/lib/listings";
import {
  canonicalUrl,
  directoryIndexMeta,
  filteredListingMeta,
  matchingPlaces,
  parsePage,
} from "@/lib/directory-seo";
import { breadcrumbJsonLd, collectionJsonLd } from "@/lib/seo";
import type { CategorySlug, SortOption } from "@/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<DirectorySearchParams>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const page = parsePage(sp.page);
  const places = await getAllPlaces();
  const filtered = Boolean(
    sp.neighborhood || sp.q || sp.open === "true" || (sp.sort && sp.sort !== "best-overall"),
  );
  const meta = filtered
    ? filteredListingMeta({
        label: "Directory",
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
    : directoryIndexMeta(places, page);
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: filtered
        ? canonicalUrl("/directory", sp, page)
        : page > 1
          ? `${SITE_URL}/directory?page=${page}`
          : `${SITE_URL}/directory`,
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: filtered
        ? canonicalUrl("/directory", sp, page)
        : page > 1
          ? `${SITE_URL}/directory?page=${page}`
          : `${SITE_URL}/directory`,
    },
  };
}

export default async function DirectoryPage({
  searchParams,
}: {
  searchParams: Promise<DirectorySearchParams>;
}) {
  const sp = await searchParams;
  const category =
    sp.category && CATEGORY_LABELS[sp.category as CategorySlug]
      ? (sp.category as CategorySlug)
      : undefined;
  if (category && !sp.neighborhood && !sp.q && sp.open !== "true" && (!sp.sort || sp.sort === "best-overall")) {
    const page = parsePage(sp.page);
    redirect(page > 1 ? `/directory/${category}?page=${page}` : `/directory/${category}`);
  }

  const page = parsePage(sp.page);
  const result = await getFilteredPlaces({
    neighborhood: sp.neighborhood,
    q: sp.q,
    open: sp.open === "true",
    sort: (sp.sort as SortOption) ?? "best-overall",
    page,
  });
  if (page > result.totalPages) notFound();

  return (
    <>
      <JsonLd
        data={collectionJsonLd({
          name: "Tampa Directory",
          description: "Places to eat, shop, and visit around Tampa.",
          path: "/directory",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Directory", path: "/directory" },
        ])}
      />
      <DirectoryBrowse searchParams={sp} />
    </>
  );
}
