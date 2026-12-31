import { llmsIndex, markdownResponse } from "@/lib/markdown";

export const dynamic = "force-static";

export async function GET() {
  return markdownResponse(await llmsIndex(), "/llms.txt", "plain");
}
