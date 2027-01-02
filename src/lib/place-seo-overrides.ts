/** Hand-written search titles for the highest-impression place pages. */
export const PLACE_SEO_OVERRIDES: Record<string, { title: string; description: string }> = {
  "burlington-5": {
    title: "Burlington W Hillsborough Ave, Tampa: Hours, Phone & Tips",
    description:
      "Burlington at 11655 W Hillsborough Ave, Tampa. Hours and phone (813) 547-4585 are listed here, with photos and tips before you shop this clothing store.",
  },
  "ulta-beauty": {
    title: "Ulta Beauty Citrus Plaza Dr, Tampa: Hours, Phone & Tips",
    description:
      "Ulta Beauty at 12715 Citrus Plaza Dr, Tampa. Hours and phone (813) 926-7110 are on this page, with the address and visit tips before you stop at this store.",
  },
  "chick-fil-a-15": {
    title: "Chick-fil-A on E Fowler Ave, Tampa: Hours, Phone & Tips",
    description:
      "Chick-fil-A at 2811 E Fowler Ave, Tampa. Hours and phone (813) 631-5110 are listed here, with the address and local tips before you pick up or dine in.",
  },
  "costco-2": {
    title: "Costco Wholesale W Linebaugh, Tampa: Hours & Phone Tips",
    description:
      "Costco Wholesale at 8712 W Linebaugh Ave, Tampa. Hours and phone (813) 616-7001 are on this page, with the warehouse address and tips before you shop here.",
  },
  aldi: {
    title: "ALDI on US-301, Riverview FL: Hours, Phone & Local Tips",
    description:
      "ALDI at 8613 US-301 in Riverview, FL. Hours and phone (855) 955-2534 are listed here, with the address and local tips before you shop this supermarket.",
  },
};

export function placeSeoOverride(slug: string): { title: string; description: string } | null {
  return PLACE_SEO_OVERRIDES[slug] ?? null;
}
