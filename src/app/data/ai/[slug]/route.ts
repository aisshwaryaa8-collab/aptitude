import { loadTopic } from "@/lib/ai/topic";
import { renderQuestions } from "@/lib/catalogue";

/** Questions of an AI topic, for the retry list. */
export async function GET(_: Request, { params }: RouteContext<"/data/ai/[slug]">) {
  const state = await loadTopic((await params).slug);
  if (state === "offline") return new Response(null, { status: 503 });
  if (state?.status !== "ready") return new Response(null, { status: 404 });
  return Response.json(renderQuestions(state.content.topic));
}
