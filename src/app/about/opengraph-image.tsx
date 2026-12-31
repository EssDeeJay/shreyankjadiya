import { ogImage, ogSize } from "@/lib/og";

export const alt = "About Shreyank Jadiya, full-stack developer in Toronto";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return ogImage({ title: "From electrical engineer to Shopify developer", footer: "About me" });
}
