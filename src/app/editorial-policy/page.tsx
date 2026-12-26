import type { Metadata } from "next";
import Link from "next/link";
import { withSiteName } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

const description =
  "How Visit In Tampa researches guides, labels first-hand visits, updates hours, and corrects mistakes. Written by Ben Hayes.";

export const metadata: Metadata = pageMetadata({
  title: withSiteName("Editorial Policy"),
  description,
  path: "/editorial-policy",
});

export default function EditorialPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="font-display font-800 text-[38px] md:text-[52px] text-gulf-900 mb-6">
        Editorial Policy
      </h1>
      <p className="text-ink-600 leading-relaxed mb-4">
        Visit In Tampa is written by Ben Hayes. Most guides come from a six-month stay in Tampa
        from November 2025 to May 2026, plus later checks of official pages when hours, tickets, or
        addresses needed a current source.
      </p>
      <h2 className="font-display font-700 text-[22px] text-gulf-900 mt-10 mb-3">
        First-hand visits and research
      </h2>
      <p className="text-ink-600 leading-relaxed mb-4">
        When a guide is based on a personal visit, the article says so. When it is based on
        research instead, the article says that too. I do not invent prices, wait times, or
        rankings.
      </p>
      <h2 className="font-display font-700 text-[22px] text-gulf-900 mt-10 mb-3">Updates</h2>
      <p className="text-ink-600 leading-relaxed mb-4">
        Hours, menus, and ticket rules change. Guides show a published date and, when revised, a
        last-updated date. For anything time-sensitive, confirm with the business before you go.
      </p>
      <h2 className="font-display font-700 text-[22px] text-gulf-900 mt-10 mb-3">Corrections</h2>
      <p className="text-ink-600 leading-relaxed mb-4">
        If a fact is wrong, email{" "}
        <a
          href="mailto:contact@visitintampa.com"
          className="text-gulf-700 underline underline-offset-2"
        >
          contact@visitintampa.com
        </a>{" "}
        with the page URL and the correction. I fix confirmed errors and update the page date.
      </p>
      <h2 className="font-display font-700 text-[22px] text-gulf-900 mt-10 mb-3">
        Advertising and affiliates
      </h2>
      <p className="text-ink-600 leading-relaxed mb-4">
        The site may show Google ads and Booking.com affiliate links. Those relationships do not
        decide which places I recommend. See the{" "}
        <Link href="/disclaimer" className="text-gulf-700 underline underline-offset-2">
          disclaimer
        </Link>{" "}
        and{" "}
        <Link href="/about" className="text-gulf-700 underline underline-offset-2">
          About page
        </Link>
        .
      </p>
    </div>
  );
}
