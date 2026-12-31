import { ogImage, ogSize } from "@/lib/og";

export const alt = "Shopify development blog by Shreyank Jadiya";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return ogImage({ title: "Shopify and web development articles", footer: "Blog" });
}
