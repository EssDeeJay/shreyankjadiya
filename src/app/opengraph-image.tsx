import { ogImage, ogSize } from "@/lib/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name}, Shopify Plus and full-stack developer in Toronto`;
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return ogImage({
    title: "Shopify Plus and full-stack developer",
    footer: "Toronto, Ontario, Canada",
  });
}
