import { llmsFull, markdownResponse } from "@/lib/markdown";

export const dynamic = "force-static";

export async function GET() {
  return markdownResponse(await llmsFull(), "/llms-full.txt", "plain");
}
