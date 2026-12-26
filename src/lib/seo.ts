import { SITE_NAME, SITE_URL } from "@/config/site";

export const DEFAULT_OG_IMAGE = {
  url: "/og-default.png",
  width: 1200,
  height: 630,
  alt: `${SITE_NAME} — an independent guide to Tampa, FL`,
} as const;

export const PUBLISHER_LOGO_URL = `${SITE_URL}/icon-512.png`;

export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  if (pathOrUrl === "/" || pathOrUrl === "") return `${SITE_URL}/`;
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

export function canonicalPath(path: string): string {
  if (!path || path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function websiteHref(website: string | undefined): string | null {
  const raw = website?.trim();
  if (!raw) return null;
  if (/^https?:\/\//i.test(raw)) return raw;
  return `https://${raw.replace(/^\/+/, "")}`;
}

export function tidyFaqText(text: string): string {
  return text.replace(/\.{2,}/g, ".").replace(/\s+/g, " ").trim();
}

export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
}): {
  title: string;
  description: string;
  alternates: { canonical: string };
  robots?: { index: boolean; follow: boolean };
  openGraph: {
    title: string;
    description: string;
    url: string;
    images: Array<{ url: string; width?: number; height?: number; alt?: string }>;
  };
  twitter: {
    card: "summary_large_image";
    title: string;
    description: string;
    images: string[];
  };
} {
  const canonical = input.path === "/" ? `${SITE_URL}/` : canonicalPath(input.path);
  const image = input.image ?? DEFAULT_OG_IMAGE.url;
  return {
    title: input.title,
    description: input.description,
    alternates: { canonical },
    ...(input.noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: input.title,
      description: input.description,
      url: canonical,
      images: [
        input.image
          ? { url: image }
          : {
              url: DEFAULT_OG_IMAGE.url,
              width: DEFAULT_OG_IMAGE.width,
              height: DEFAULT_OG_IMAGE.height,
              alt: DEFAULT_OG_IMAGE.alt,
            },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [image],
    },
  };
}

export function breadcrumbJsonLd(
  items: Array<{ name: string; path?: string }>,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.path ? { item: canonicalPath(item.path) } : {}),
    })),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        publisher: { "@id": `${SITE_URL}/#organization` },
        author: { "@id": `${SITE_URL}/#ben-hayes` },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          url: PUBLISHER_LOGO_URL,
        },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#ben-hayes`,
        name: "Ben Hayes",
        url: `${SITE_URL}/about`,
      },
    ],
  };
}

export function collectionJsonLd(input: {
  name: string;
  description: string;
  path: string;
  items?: Array<{ name: string; path: string }>;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: input.name,
    description: input.description,
    url: canonicalPath(input.path),
    isPartOf: { "@id": `${SITE_URL}/#website` },
    ...(input.items?.length
      ? {
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: input.items.length,
            itemListElement: input.items.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.name,
              url: canonicalPath(item.path),
            })),
          },
        }
      : {}),
  };
}
