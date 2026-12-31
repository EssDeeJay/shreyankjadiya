import { PageBand } from "@/components/page-band";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <PageBand
      title="This part isn’t in the catalogue"
      lead="The address may have changed, or the link had a typo. The work and the blog are both one step away."
    >
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/work" className="button">
          See the work
        </Link>
        <Link href="/blog" className="button button-quiet">
          Read the blog
        </Link>
      </div>
    </PageBand>
  );
}
