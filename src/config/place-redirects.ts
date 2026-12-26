/**
 * Duplicate place listings for the same business. Keep the stronger URL
 * (more reviews, otherwise the cleaner slug) and 301 the extra slug to it.
 */
export const PLACE_SLUG_MERGES = [
  { keep: "circle-k-14", drop: "circle-k-10" },
  { keep: "ed-larcoms-garage-2", drop: "ed-larcoms-garage" },
  { keep: "hunters-brunch-shack-2", drop: "hunters-brunch-shack" },
  { keep: "kampsen-hearing", drop: "kampsen-hearing-2" },
  { keep: "lowes", drop: "lowes-5" },
  { keep: "ludeks-european-auto-service-2", drop: "ludeks-european-auto-service" },
  { keep: "m-e-p-foods", drop: "m-e-p-foods-2" },
  { keep: "mobil-2", drop: "mobil-7" },
  { keep: "universal-cell-champs-bayside", drop: "universal-cell-champs-bayside-2" },
  { keep: "rusty-pelican", drop: "rusty-pelican-2" },
] as const;

export const DROPPED_PLACE_SLUGS = new Set<string>(PLACE_SLUG_MERGES.map((pair) => pair.drop));

export const PLACE_SLUG_KEEP: Record<string, string> = Object.fromEntries(
  PLACE_SLUG_MERGES.map((pair) => [pair.drop, pair.keep]),
);

export const PLACE_REDIRECTS: { source: string; destination: string; statusCode: 301 }[] =
  PLACE_SLUG_MERGES.map((pair) => ({
    source: `/places/${pair.drop}`,
    destination: `/places/${pair.keep}`,
    statusCode: 301 as const,
  }));
