import type { Metadata } from "next";
import Link from "next/link";
import { withSiteName } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

const description =
  "Visit In Tampa is an independent guide. Hours, prices, and listings can change, and the site is not affiliated with the businesses it covers.";

export const metadata: Metadata = pageMetadata({
  title: withSiteName("Disclaimer"),
  description,
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="font-display font-800 text-[38px] md:text-[52px] text-gulf-900 mb-6">
        Disclaimer
      </h1>
      <p className="text-ink-600 leading-relaxed mb-4">
        Visit In Tampa is an independent local guide. It is not affiliated with the restaurants,
        shops, venues, or hotels mentioned on the site.
      </p>
      <h2 className="font-display font-700 text-[22px] text-gulf-900 mt-10 mb-3">
        Information can change
      </h2>
      <p className="text-ink-600 leading-relaxed mb-4">
        Hours, prices, menus, and ticket rules change. Check the business directly before you
        travel, book, or visit. Directory listings can lag behind a closure or a move.
      </p>
      <h2 className="font-display font-700 text-[22px] text-gulf-900 mt-10 mb-3">
        No professional advice
      </h2>
      <p className="text-ink-600 leading-relaxed mb-4">
        The guides are general travel notes, not legal, medical, or safety advice. Use your own
        judgment for weather, crowds, and accessibility.
      </p>
      <h2 className="font-display font-700 text-[22px] text-gulf-900 mt-10 mb-3">
        Ads and affiliate links
      </h2>
      <p className="text-ink-600 leading-relaxed mb-4">
        Some pages may show ads or Booking.com affiliate links. A commission does not change the
        recommendation. Read the{" "}
        <Link href="/editorial-policy" className="text-gulf-700 underline underline-offset-2">
          editorial policy
        </Link>{" "}
        for how the guides are written.
      </p>
    </div>
  );
}
