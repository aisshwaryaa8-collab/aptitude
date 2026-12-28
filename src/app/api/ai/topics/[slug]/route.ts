import { database, explainTopic, logFailure, NO_DATABASE, refuse } from "@/lib/ai/server";
import { readTopic } from "@/lib/ai/store";

/** Where a topic has got to, for the page that waits for it. */
export async function GET(_: Request, { params }: RouteContext<"/api/ai/topics/[slug]">) {
  try {
    const state = await readTopic(await database(), (await params).slug);
    if (!state) return Response.json({ status: "missing" }, { status: 404 });
    if (state.status === "ready") return Response.json({ status: "ready" });
    if (state.status === "failed") return Response.json({ status: "failed", name: state.name, message: explainTopic(state.error) });
    return Response.json(state);
  } catch (e) {
    logFailure("state", e);
    return refuse(NO_DATABASE);
  }
}
