import { ogImage, ogSize } from "@/lib/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name}, full-stack Shopify Plus developer in Toronto`;
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return ogImage({
    title: "Shopify stores, and every part behind them",
    footer: "Full-stack developer, Toronto",
  });
}
