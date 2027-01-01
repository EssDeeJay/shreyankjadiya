import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="page flex min-h-[80vh] flex-col items-start justify-center pt-24">
      <h1 className="display-xl">Page not found</h1>
      <p className="mt-6 max-w-[34rem] text-lead text-soft">
        The address may have changed, or the link had a typo.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link href="/" className="button">
          Go to the home page
        </Link>
        <Link href="/blog" className="button button-quiet">
          Read the articles
        </Link>
      </div>
    </div>
  );
}
