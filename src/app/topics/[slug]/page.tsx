import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Check, X } from "lucide-react";
import { findTopic, readyTopics } from "@content/index";
import { ButtonLink, Card, Rich } from "@/components/ui";
import { math } from "@/lib/rich";
import { LEVELS } from "@/lib/types";

export const dynamicParams = false;
export const generateStaticParams = () => readyTopics.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = findTopic((await params).slug);
  return { title: entry?.title, description: entry?.topic.summary };
}

const parts = [
  { id: "concept", label: "Concept" },
  { id: "formulas", label: "Formulas" },
  { id: "shortcuts", label: "Shortcuts" },
  { id: "traps", label: "Common traps" },
  { id: "practice", label: "Practice" },
];

export default async function TopicPage({ params }: Props) {
  const entry = findTopic((await params).slug);
  if (!entry) notFound();
  const { topic, title, slug } = entry;

  return (
    <>
      <div className="mesh on-mesh px-4 pb-24 pt-28 sm:px-6 sm:pb-28 sm:pt-36">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-4xl font-semibold sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-[24rem] text-lg leading-relaxed">{topic.summary}</p>
          <ButtonLink variant="onMesh" className="mt-7" href={`/topics/${slug}/practice/easy`}>
            Practise <ArrowRight className="size-5" aria-hidden />
          </ButtonLink>
        </div>
      </div>

      <div className="px-4 pb-20 sm:px-6">
      <div className="mx-auto -mt-14 grid max-w-6xl gap-6 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <nav
          aria-label="On this page"
          className="rounded-card bg-surface p-3 shadow-lift lg:sticky lg:top-24 lg:self-start"
        >
          <ul className="flex flex-wrap lg:flex-col">
            {parts.map((p) => (
              <li key={p.id}>
                <a
                  href={`#${p.id}`}
                  className="flex min-h-11 items-center rounded-full px-4 font-medium transition-colors hover:bg-sunken"
                >
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid min-w-0 gap-6">
          <Card id="concept" aria-labelledby="concept-title">
            <h2 id="concept-title" className="text-3xl font-semibold">Concept</h2>
            <div className="mt-6 grid max-w-[68ch] gap-8">
              {topic.concept.map((c) => (
                <div key={c.title}>
                  <h3 className="text-xl font-semibold">{c.title}</h3>
                  {c.body.map((b) => (
                    <Rich key={b} text={b} className="mt-2.5" />
                  ))}
                </div>
              ))}
              {topic.examples.map((e) => (
                <div key={e.question} className="rounded-inner bg-sunken p-5 sm:p-6">
                  <h3 className="text-lg font-semibold">Worked example</h3>
                  <Rich text={e.question} className="mt-2" />
                  <ol className="mt-4 grid list-decimal gap-2 pl-5 marker:font-medium">
                    {e.steps.map((s) => (
                      <li key={s} className="pl-1"><Rich as="span" text={s} /></li>
                    ))}
                  </ol>
                  <p className="mt-4 font-semibold">Answer: {e.answer}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card id="formulas" aria-labelledby="formulas-title">
            <h2 id="formulas-title" className="text-3xl font-semibold">Formulas</h2>
            <dl className="mt-4 divide-y divide-line">
              {topic.formulas.map((f) => (
                <div key={f.name} className="grid gap-x-8 gap-y-3 py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center">
                  <dt>
                    <span className="block font-semibold">{f.name}</span>
                    <span className="block text-[0.9375rem] text-muted">{f.note}</span>
                  </dt>
                  <dd tabIndex={0} className="overflow-x-auto overflow-y-hidden" dangerouslySetInnerHTML={{ __html: math(f.tex, true) }} />
                </div>
              ))}
            </dl>
            {topic.table && (
              <div className="mt-6 rounded-inner bg-sunken p-5 sm:p-6">
                <h3 className="text-lg font-semibold">{topic.table.title}</h3>
                <p className="mt-1 text-[0.9375rem] text-muted">{topic.table.note}</p>
                <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5 sm:grid-cols-3">
                  {topic.table.rows.map(([a, b]) => (
                    <li key={a}><Rich as="span" text={`$${a} = ${b}$`} /></li>
                  ))}
                </ul>
              </div>
            )}
          </Card>

          <Card id="shortcuts" aria-labelledby="shortcuts-title">
            <h2 id="shortcuts-title" className="text-3xl font-semibold">Shortcuts</h2>
            <div className="mt-4 divide-y divide-line">
              {topic.shortcuts.map((s) => (
                <div key={s.name} className="grid gap-2.5 py-6 last:pb-0 *:max-w-[68ch]">
                  <h3 className="text-xl font-semibold">{s.name}</h3>
                  <Rich text={s.how} />
                  <Rich text={`**Example.** ${s.example}`} />
                  <Rich text={`**When it works.** ${s.limits}`} className="text-muted" />
                </div>
              ))}
            </div>
          </Card>

          <Card id="traps" aria-labelledby="traps-title">
            <h2 id="traps-title" className="text-3xl font-semibold">Common traps</h2>
            <ul className="mt-4 divide-y divide-line">
              {topic.traps.map((t) => (
                <li key={t.mistake} className="grid gap-2.5 py-5 last:pb-0 *:max-w-[68ch]">
                  <div className="flex gap-3">
                    <X className="mt-1 size-5 shrink-0 text-wrong" aria-label="Mistake" />
                    <Rich text={t.mistake} className="font-semibold" />
                  </div>
                  <div className="flex gap-3">
                    <Check className="mt-1 size-5 shrink-0 text-right-ink" aria-label="Fix" />
                    <Rich text={t.fix} />
                  </div>
                </li>
              ))}
            </ul>
          </Card>

          <Card id="practice" aria-labelledby="practice-title">
            <h2 id="practice-title" className="text-3xl font-semibold">Practice</h2>
            <p className="mt-3 max-w-[60ch] text-muted">
              Every answer here was worked out a second time by code before it was published.
            </p>
            <ul className="mt-4 divide-y divide-line">
              {LEVELS.map((l) => (
                <li key={l.id} className="flex items-center gap-4 py-4 last:pb-0">
                  <span className="flex-1">
                    <span className="block text-lg font-semibold">{l.label}</span>
                    <span className="block text-[0.9375rem] text-muted">
                      {topic.questions.filter((q) => q.level === l.id).length} questions
                    </span>
                  </span>
                  <ButtonLink
                    variant={l.id === "easy" ? "primary" : "secondary"}
                    href={`/topics/${slug}/practice/${l.id}`}
                    aria-label={`Start ${l.label} questions`}
                  >
                    Start
                  </ButtonLink>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
      </div>
    </>
  );
}
