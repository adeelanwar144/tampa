import { SITE_URL } from "@/config/site";
import type { ListingSeoContent } from "@/lib/listing-content";
import type { Hours, Place } from "@/types";

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

function postalAddress(address: string) {
  const streetAddress = address.split(",")[0]?.trim() || address;
  const zip = address.match(/\b(\d{5})(?:-\d{4})?\b/)?.[1];
  const cityPart = address
    .split(",")
    .map((part) => part.trim())
    .find((part, index) => index > 0 && !/^FL\b/i.test(part) && !/^\d/.test(part));
  const addressLocality = cityPart?.replace(/\s+FL\b.*$/i, "").trim() || "Tampa";
  return {
    "@type": "PostalAddress",
    streetAddress,
    addressLocality,
    addressRegion: "FL",
    ...(zip ? { postalCode: zip } : {}),
    addressCountry: "US",
  };
}

function schemaType(place: Place): string {
  if (place.category === "food-drink") return "Restaurant";
  if (place.category === "bars-nightlife") return "BarOrPub";
  if (place.category === "hotels-lodging") return "Hotel";
  if (place.category === "attractions") return "TouristAttraction";
  if (place.category === "beaches-outdoors") return "TouristAttraction";
  if (place.category === "shopping") return "Store";
  return "LocalBusiness";
}

function hoursForSchema(place: Place, listing?: ListingSeoContent | null): Hours | null {
  if (listing?.hoursMode === "call") return null;
  if (listing?.hoursMode === "verified" && listing.openingHours) {
    const hours: Hours = {};
    for (const [day, value] of Object.entries(listing.openingHours)) {
      const index = Number(day);
      if (!Number.isInteger(index) || index < 0 || index > 6) continue;
      if ("closed" in value || "label" in value) continue;
      hours[index] = { open: value.open, close: value.close };
    }
    return hours;
  }
  return place.hours;
}

function openingHours(hours: Hours) {
  return Object.entries(hours)
    .map(([day, hours]) => {
      if (!hours) return null;
      const index = Number(day);
      return {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: DAY_NAMES[index] ?? undefined,
        opens: hours.open,
        closes: hours.close,
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
}

export function placeJsonLd(place: Place, listing?: ListingSeoContent | null) {
  const source = hoursForSchema(place, listing);
  const hours = source ? openingHours(source) : [];
  return {
    "@context": "https://schema.org",
    "@type": listing?.schemaType || schemaType(place),
    name: place.name,
    description: place.tagline || undefined,
    address: place.address ? postalAddress(place.address) : undefined,
    ...(place.images[0]
      ? {
          image: place.images[0].startsWith("http")
            ? place.images[0]
            : `${SITE_URL}${place.images[0]}`,
        }
      : {}),
    geo:
      place.lat && place.lng
        ? { "@type": "GeoCoordinates", latitude: place.lat, longitude: place.lng }
        : undefined,
    telephone: place.phone || undefined,
    url: place.website || undefined,
    ...(hours.length ? { openingHoursSpecification: hours } : {}),
    ...(place.neighborhood
      ? { containedInPlace: { "@type": "Place", name: place.neighborhood } }
      : {}),
  };
}

export function faqJsonLd(faq: Array<{ q: string; a: string }>) {
  if (faq.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q.replace(/\.{2,}/g, "."),
      acceptedAnswer: { "@type": "Answer", text: item.a.replace(/\.{2,}/g, ".") },
    })),
  };
}
