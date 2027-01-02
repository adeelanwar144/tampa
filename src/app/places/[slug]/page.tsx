import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Star, MapPin, Phone, Globe, ChevronRight, Accessibility, Navigation } from "lucide-react";
import {
  getPlaceBySlug,
  getPlaceNamePeers,
  getRelatedPlaces,
  formatTime,
  getPlaceTimeParts,
  CATEGORY_LABELS,
} from "@/lib/listings";
import {
  placeHeading,
  placeMetaDescription,
  placeMetaTitle,
  usableStoredDescription,
  usableStoredTitle,
} from "@/lib/directory-seo";
import { placeSeoOverride } from "@/lib/place-seo-overrides";
import { DEFAULT_OG_IMAGE, websiteHref } from "@/lib/seo";
import { extractListingFact } from "@/lib/listing-fact";
import { getListingContent, type ListingDayHours, type ListingSeoContent } from "@/lib/listing-content";
import { faqJsonLd, placeJsonLd } from "@/lib/place-jsonld";
import { PlaceCard } from "@/components/places/PlaceCard";
import { ListingFaq, ListingSeoBody } from "@/components/places/ListingSeoContent";
import { StatusBadge } from "@/components/places/PlaceLiveStatus";
import { PlaceMapSection } from "@/components/places/PlaceMapSection";
import { coordsInPmtilesBbox } from "@/data/map-tiles";
import { neighborhoodFromSlug } from "@/data/neighborhoods";
import { SITE_URL } from "@/config/site";
import type { Hours, Place } from "@/types";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const place = await getPlaceBySlug(slug);
  if (!place) return {};
  const [peers, listing] = await Promise.all([
    getPlaceNamePeers(place),
    getListingContent(slug),
  ]);

  const override = placeSeoOverride(place.slug);
  const storedTitle = listing?.metaTitle.trim() ?? "";
  const storedDescription = listing?.metaDescription.trim() ?? "";
  const title = override?.title
    ?? (usableStoredTitle(storedTitle, place.slug) ? storedTitle : placeMetaTitle(place, peers));
  const fact = listing ? extractListingFact(listing.contentHtml, place.name) : "";
  const description = override?.description
    ?? (usableStoredDescription(storedDescription, place.slug)
      ? storedDescription
      : placeMetaDescription(place, peers, fact));
  const canonical = `${SITE_URL}/places/${place.slug}`;
  const image = place.images[0] || DEFAULT_OG_IMAGE.url;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      images: [{ url: image }],
      type: "article",
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

function verifiedHours(listing: ListingSeoContent | null): Hours | null {
  if (!listing || listing.hoursMode !== "verified" || !listing.openingHours) return null;
  const hours: Hours = {};
  for (const [day, value] of Object.entries(listing.openingHours)) {
    const index = Number(day);
    if (!Number.isInteger(index) || index < 0 || index > 6) continue;
    if ("closed" in value) hours[index] = null;
    else if ("open" in value) hours[index] = { open: value.open, close: value.close };
  }
  return hours;
}

function hoursCell(dayHours: ListingDayHours | { open: string; close: string } | null | undefined): string {
  if (dayHours == null) return dayHours === null ? "Closed" : "Call ahead";
  if ("closed" in dayHours) return "Closed";
  if ("label" in dayHours) return dayHours.label;
  return `${formatTime(dayHours.open)} – ${formatTime(dayHours.close)}`;
}

function schedulePlace(place: Place, listing: ListingSeoContent | null): Place {
  if (listing?.hoursMode === "call") return { ...place, hours: {} };
  const hours = verifiedHours(listing);
  if (!hours) return place;
  return { ...place, hours };
}

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export default async function PlaceDetailPage({ params }: Props) {
  const { slug } = await params;
  const [place, listingContent] = await Promise.all([getPlaceBySlug(slug), getListingContent(slug)]);
  if (!place) notFound();

  const [related, peers] = await Promise.all([getRelatedPlaces(place, 3), getPlaceNamePeers(place)]);
  const heading = placeHeading(place, peers);
  const website = websiteHref(place.website);
  const now = new Date();
  const { dayOfWeek: todayIdx } = getPlaceTimeParts(place, now);

  const mapsUrl =
    place.googleMapsUri ??
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.address)}`;
  const directionsUrl =
    place.googleMapsUri ??
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place.address)}`;
  const reviews = (place.reviews ?? []).slice(0, 5);
  const priceLabel = place.priceLevel ? "$".repeat(place.priceLevel) : null;
  const neighborhoodHref =
    place.neighborhood &&
    place.neighborhoodSlug &&
    neighborhoodFromSlug(place.neighborhoodSlug)
      ? `/neighborhoods/${place.neighborhoodSlug}`
      : null;
  const serviceBadges = [
    place.delivery ? "Delivery" : null,
    place.takeout ? "Takeout" : null,
    place.dineIn ? "Dine-in" : null,
  ].filter((label): label is string => Boolean(label));

  const jsonLd = placeJsonLd(place, listingContent);
  const schedule = schedulePlace(place, listingContent);
  const faqLd = listingContent ? faqJsonLd(listingContent.faq) : null;

  const breadcrumbItems = [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Directory", item: `${SITE_URL}/directory` },
    {
      "@type": "ListItem",
      position: 3,
      name: CATEGORY_LABELS[place.category],
      item: `${SITE_URL}/directory/${place.category}`,
    },
    ...(neighborhoodHref
      ? [
          {
            "@type": "ListItem",
            position: 4,
            name: place.neighborhood,
            item: `${SITE_URL}${neighborhoodHref}`,
          },
        ]
      : []),
    {
      "@type": "ListItem",
      position: neighborhoodHref ? 5 : 4,
      name: place.name,
    },
  ];

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {faqLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      ) : null}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-ink-600 mb-6 flex-wrap">
          <Link href="/" className="hover:text-gulf-700 transition-hover">Home</Link>
          <ChevronRight size={14} className="opacity-40" />
          <Link href="/directory" className="hover:text-gulf-700 transition-hover">Directory</Link>
          <ChevronRight size={14} className="opacity-40" />
          <Link href={`/directory/${place.category}`} className="hover:text-gulf-700 transition-hover">
            {CATEGORY_LABELS[place.category]}
          </Link>
          {neighborhoodHref ? (
            <>
              <ChevronRight size={14} className="opacity-40" />
              <Link href={neighborhoodHref} className="hover:text-gulf-700 transition-hover">
                {place.neighborhood}
              </Link>
            </>
          ) : null}
          <ChevronRight size={14} className="opacity-40" />
          <span className="text-gulf-900 font-medium">{place.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-10">
          <div>
            <div className="grid grid-cols-3 gap-2 mb-8">
              <div className="col-span-2 relative rounded-[var(--radius-img)] overflow-hidden aspect-[4/3]">
                {place.images[0] && (
                  <Image
                    src={place.images[0]}
                    alt={`Main photo of ${place.name}`}
                    fill
                    className="object-cover"
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 66vw"
                  />
                )}
              </div>
              <div className="grid grid-rows-2 gap-2">
                {[1, 2].map((i) =>
                  place.images[i] ? (
                    <div key={i} className="relative rounded-[var(--radius-img)] overflow-hidden">
                      <Image
                        src={place.images[i]}
                        alt={`Photo ${i + 1} of ${place.name}`}
                        fill
                        className="object-cover"
                        sizes="25vw"
                      />
                    </div>
                  ) : (
                    <div key={i} className="rounded-[var(--radius-img)] bg-gulf-50" />
                  )
                )}
              </div>
            </div>

            <div className="mb-6">
              <p className="text-sm font-medium text-ink-600 mb-1.5">
                {[CATEGORY_LABELS[place.category], place.subcategory, place.neighborhood]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              <h1 className="font-display font-800 text-[38px] leading-tight text-gulf-900 mb-3">
                {heading}
              </h1>

              <div className="flex items-center flex-wrap gap-x-3 gap-y-2 text-sm text-ink-600 mb-4">
                {place.reviewCount > 0 ? (
                  <span className="flex items-center gap-1">
                    <Star size={15} fill="#D8A02E" stroke="none" />
                    <span className="font-semibold text-gulf-900">{place.rating.toFixed(1)}</span>
                    <span>({place.reviewCount.toLocaleString("en-US")} reviews)</span>
                  </span>
                ) : null}
                {priceLabel ? (
                  <>
                    {place.reviewCount > 0 ? <span className="opacity-40">·</span> : null}
                    <span aria-label={`Price ${priceLabel}`}>{priceLabel}</span>
                  </>
                ) : null}
                {place.neighborhood ? (
                  <>
                    {place.reviewCount > 0 || priceLabel ? <span className="opacity-40">·</span> : null}
                    {neighborhoodHref ? (
                      <Link
                        href={neighborhoodHref}
                        className="flex items-center gap-1 hover:text-gulf-700 transition-hover"
                      >
                        <MapPin size={13} className="text-gulf-500" />
                        {place.neighborhood}
                      </Link>
                    ) : (
                      <span className="flex items-center gap-1">
                        <MapPin size={13} className="text-gulf-500" />
                        {place.neighborhood}
                      </span>
                    )}
                  </>
                ) : null}
                {place.wheelchairAccessible ? (
                  <>
                    {place.reviewCount > 0 || priceLabel || place.neighborhood ? (
                      <span className="opacity-40">·</span>
                    ) : null}
                    <span className="flex items-center gap-1 text-gulf-700">
                      <Accessibility size={14} aria-hidden="true" />
                      Wheelchair accessible
                    </span>
                  </>
                ) : null}
              </div>

              <StatusBadge place={schedule} />

              {(serviceBadges.length > 0 || place.wheelchairAccessible) && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {serviceBadges.map((label) => (
                    <span
                      key={label}
                      className="inline-flex items-center px-2.5 py-1 rounded-[var(--radius-pill)] text-xs font-medium bg-gulf-50 text-gulf-700 border border-line"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {(place.description.trim() || !listingContent) && (
              <div className="max-w-none mb-8 space-y-4">
                {place.description.split("\n\n").map((para, i) => (
                  <p key={i} className="text-ink-600 leading-relaxed text-base">
                    {para}
                  </p>
                ))}
              </div>
            )}

            {!listingContent ? (
              <section className="mb-8">
                <h2 className="font-display font-700 text-[22px] text-gulf-900 mb-3">
                  Plan a visit to {place.name}
                </h2>
                <p className="text-ink-600 leading-relaxed text-base mb-3">
                  {place.name} is listed as {place.subcategory || CATEGORY_LABELS[place.category]}
                  {place.neighborhood ? ` in ${place.neighborhood}` : ""}
                  {place.address ? ` at ${place.address}` : " in Tampa"}. Use this page for the
                  address, phone, photos, and hours before you go.
                </p>
                <p className="text-ink-600 leading-relaxed text-base">
                  Hours and services change, so confirm with the business if the trip depends on a
                  specific opening time. Nearby listings in the same category are linked below when
                  I have them.
                </p>
              </section>
            ) : null}

            {listingContent ? <ListingSeoBody html={listingContent.contentHtml} /> : null}
            {listingContent ? <ListingFaq items={listingContent.faq} /> : null}

            {place.tags.length > 0 && (
              <div className="mb-8">
                <h2 className="font-display font-700 text-base text-gulf-900 mb-3">
                  What to know
                </h2>
                <ul className="grid grid-cols-2 gap-2">
                  {place.tags.map((tag) => (
                    <li
                      key={tag}
                      className="flex items-center gap-2 text-sm text-ink-600 bg-gulf-50 rounded-[var(--radius-btn)] px-3 py-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gulf-700 flex-shrink-0" />
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {reviews.length > 0 && (
              <section className="mb-8">
                <h2 className="font-display font-700 text-base text-gulf-900 mb-3">Reviews</h2>
                <ul className="space-y-4">
                  {reviews.map((review, index) => {
                    const author = review.authorName ?? "Google reviewer";
                    return (
                      <li key={`${author}-${index}`} className="border border-line rounded-[var(--radius-card)] p-4">
                        <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-sm mb-2">
                          <span className="flex items-center gap-1 text-gulf-900 font-medium">
                            <Star size={13} fill="#D8A02E" stroke="none" />
                            {review.rating != null ? review.rating.toFixed(1) : "—"}
                          </span>
                          {review.relativeTime ? (
                            <span className="text-ink-600">{review.relativeTime}</span>
                          ) : null}
                          {review.authorUri ? (
                            <a
                              href={review.authorUri}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-gulf-700 hover:text-gulf-500 transition-hover"
                            >
                              {author}
                            </a>
                          ) : (
                            <span className="text-ink-600">{author}</span>
                          )}
                        </div>
                        {review.text ? (
                          <p className="text-sm text-ink-600 leading-relaxed">{review.text}</p>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}
          </div>

          <div className="space-y-6">
            <div className="sticky top-24 rounded-[var(--radius-card)] border border-line bg-white p-5">
              <h2 className="font-display font-700 text-base text-gulf-900 mb-4">Hours</h2>
              {listingContent?.hoursMode === "call" ||
              (listingContent?.hoursMode !== "verified" && Object.keys(schedule.hours).length === 0) ? (
                <p className="text-sm text-ink-600 mb-5">Call ahead to confirm hours.</p>
              ) : (
              <table className="w-full text-sm mb-5" aria-label="Weekly hours">
                <tbody>
                  {DAY_NAMES.map((day, i) => {
                    const verified = listingContent?.hoursMode === "verified" ? listingContent.openingHours?.[String(i)] : undefined;
                    const dayHours = verified ?? schedule.hours[i];
                    const isToday = i === todayIdx;
                    return (
                      <tr
                        key={day}
                        className={isToday ? "font-semibold text-gulf-900" : "text-ink-600"}
                      >
                        <td className="py-1 pr-4 w-28">
                          {isToday ? <span className="text-gulf-700">{day}</span> : day}
                        </td>
                        <td className="py-1">{hoursCell(dayHours)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              )}
              {listingContent?.hoursNote ? (
                <p className="text-sm text-ink-600 mb-5">{listingContent.hoursNote}</p>
              ) : null}

              <div className="border-t border-line pt-4 space-y-3">
                <div>
                  <p className="text-xs font-medium text-ink-600 mb-2">Map</p>
                  {coordsInPmtilesBbox(place.lat, place.lng) ? (
                    <PlaceMapSection
                      lat={place.lat}
                      lng={place.lng}
                      title={place.name}
                      mapsUrl={mapsUrl}
                    />
                  ) : (
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm font-medium text-gulf-700 hover:text-gulf-500 transition-hover"
                    >
                      Open in Google Maps
                    </a>
                  )}
                </div>

                <div>
                  <p className="text-xs font-medium text-ink-600 mb-1">Address</p>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gulf-700 hover:text-gulf-500 transition-hover"
                  >
                    {place.address}
                  </a>
                </div>

                {place.phone && (
                  <div>
                    <p className="text-xs font-medium text-ink-600 mb-1">Phone</p>
                    <a
                      href={`tel:${place.phone.replace(/[^\d+]/g, "")}`}
                      className="flex items-center gap-1.5 text-sm text-gulf-700 hover:text-gulf-500 transition-hover"
                    >
                      <Phone size={13} />
                      {place.phone}
                    </a>
                  </div>
                )}

                {website && (
                  <div>
                    <p className="text-xs font-medium text-ink-600 mb-1">Website</p>
                    <a
                      href={website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm text-gulf-700 hover:text-gulf-500 transition-hover"
                    >
                      <Globe size={13} />
                      Visit website
                    </a>
                  </div>
                )}

                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-[var(--radius-btn)] bg-gulf-700 text-white text-sm font-medium hover:bg-gulf-500 transition-hover"
                >
                  <Navigation size={14} />
                  Get directions
                </a>
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-16 pt-8 border-t border-line">
            <h2 className="font-display font-700 text-[22px] text-gulf-900 mb-6">
              More places in {place.neighborhood}
            </h2>
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
              {related.map((p) => (
                <PlaceCard key={p.id} place={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
