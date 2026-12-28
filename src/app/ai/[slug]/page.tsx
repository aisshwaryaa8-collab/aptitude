import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { explainTopic } from "@/lib/ai/server";
import { loadTopic } from "@/lib/ai/topic";
import { rich } from "@/lib/rich";
import { Offline } from "@/components/notice-page";
import { TopicFailed, TopicWaiting } from "@/components/topic-waiting";
import { TopicView } from "@/components/topic-view";
import { Card, Html } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const state = await loadTopic((await params).slug);
  return { title: state && state !== "offline" && state.status === "ready" ? state.content.title : "AI topic", robots: { index: false } };
}

const LETTERS = ["A", "B", "C", "D"];

export default async function AiTopicPage({ params }: Props) {
  const { slug } = await params;
  const state = await loadTopic(slug);
  if (!state) notFound();
  if (state === "offline") return <Offline />;
  if (state.status === "working") return <TopicWaiting slug={slug} checking={state.checking} />;
  if (state.status === "failed") return <TopicFailed name={state.name} message={explainTopic(state.error)} final={state.error === "unsuitable"} />;

  const { title, topic, disputed } = state.content;
  return (
    <TopicView
      title={title}
      topic={topic}
      label={<p className="mt-4 font-medium">AI-generated. Check anything that looks odd.</p>}
      checked="Written by AI. A second AI model answered each question without seeing the first answer. Only questions where both agree are in this set. The lesson itself had no second check."
    >
      {disputed.length > 0 && (
        <Card aria-labelledby="disputed-title">
          <h2 id="disputed-title" className="text-3xl font-semibold">The two checks disagreed</h2>
          <p className="mt-3 max-w-[60ch] text-muted">
            At least one of these answers is wrong, or the question is unclear. They are left out of practice and don’t count towards your accuracy.
          </p>
          <ul className="mt-4 divide-y divide-line">
            {disputed.map((q) => (
              <li key={q.text} className="max-w-[68ch] py-5 last:pb-0">
                <Html html={rich(q.text)} className="block font-medium" />
                <ol className="mt-3 grid gap-1">
                  {q.options.map((o, i) => (
                    <li key={o} className="flex gap-3">
                      <span className="w-4 font-semibold text-muted">{LETTERS[i]}</span>
                      <Html html={rich(o)} />
                    </li>
                  ))}
                </ol>
                <p className="mt-3">
                  First check: <strong className="font-semibold">{LETTERS[q.first]}</strong>. Second check:{" "}
                  <strong className="font-semibold">{q.second === null ? "no single right option" : LETTERS[q.second]}</strong>.
                </p>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </TopicView>
  );
}
