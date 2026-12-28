import { remaining } from "@/lib/ai/server";

/** How many AI requests this visitor has left today. */
export async function GET() {
  return Response.json(await remaining(), { headers: { "Cache-Control": "no-store" } });
}
