import { ogImage, ogSize } from "@/lib/og";

export const alt = "Selected work by Shreyank Jadiya";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return ogImage({ title: "Stores, apps and the systems behind them", footer: "Selected work" });
}
