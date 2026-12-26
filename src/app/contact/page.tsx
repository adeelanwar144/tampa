import type { Metadata } from "next";
import Link from "next/link";
import { withSiteName } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

const description =
  "Email me at contact@visitintampa.com if you have a question, a correction, or a place I should cover. I read those notes and use them to fix the guide.";

export const metadata: Metadata = pageMetadata({
  title: withSiteName("Contact Me"),
  description,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="font-display font-800 text-[38px] md:text-[52px] text-gulf-900 mb-6">
        Contact Me
      </h1>
      <p className="text-ink-600 leading-relaxed mb-4">
        Have a question, a correction, or a place I should cover? Email me at{" "}
        <a
          href="mailto:contact@visitintampa.com"
          className="text-gulf-700 underline underline-offset-2 hover:text-gulf-500"
        >
          contact@visitintampa.com
        </a>
        .
      </p>
      <h2 className="font-display font-700 text-[22px] text-gulf-900 mt-10 mb-3">
        What to include
      </h2>
      <p className="text-ink-600 leading-relaxed mb-4">
        If a listing is wrong, send the business name, the page URL, and what changed. Hours,
        addresses, and closures move faster than a directory can, so a dated note helps me fix the
        page quickly.
      </p>
      <p className="text-ink-600 leading-relaxed">
        For how guides are researched and corrected, read the{" "}
        <Link href="/editorial-policy" className="text-gulf-700 underline underline-offset-2">
          editorial policy
        </Link>
        .
      </p>
    </div>
  );
}
