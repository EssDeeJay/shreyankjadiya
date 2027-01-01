import { HEADLINE, HEADLINE_HIGHLIGHT } from "@/data/profile";
import { ogImage, ogSize } from "@/lib/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name}, ${SITE.jobTitle} in Toronto`;
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return ogImage({
    title: HEADLINE,
    highlight: HEADLINE_HIGHLIGHT,
    footer: `${SITE.jobTitle}, ${SITE.location.city}`,
  });
}
