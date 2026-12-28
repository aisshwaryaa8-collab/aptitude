import { readyTopics } from "@content/index";
import { practiceQuestions } from "@/lib/catalogue";

/** One static JSON file of rendered questions per topic, for the retry list. */
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => readyTopics.map(({ slug }) => ({ slug }));

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  return Response.json(practiceQuestions((await params).slug));
}
