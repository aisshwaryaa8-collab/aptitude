import { Check, X } from "lucide-react";
import { LevelList } from "@/components/level-list";
import { Rich } from "@/components/rich";
import { ScrollBox } from "@/components/scroll-box";
import { SectionNav } from "@/components/section-nav";
import { TopicStart } from "@/components/topic-start";
import { Card } from "@/components/ui";
import { anchor } from "@/lib/anchor";
import { outline } from "@/lib/catalogue";
import { givenHtml } from "@/lib/given";
import { math } from "@/lib/rich";
import type { Given, Topic } from "@/lib/types";

const parts = [
  { id: "concept", label: "Concept" },
  { id: "formulas", label: "Formulas" },
  { id: "shortcuts", label: "Shortcuts" },
  { id: "traps", label: "Common traps" },
  { id: "practice", label: "Practice" },
];

const GivenBlock = ({ given }: { given: Given }) => (
  <div className="given mt-3" dangerouslySetInnerHTML={{ __html: givenHtml(given) }} />
);

/** A whole topic: lesson, formulas, shortcuts, traps and practice. Built-in and AI topics share it. */
export function TopicView({
  title,
  topic,
  checked,
  label,
  children,
}: {
  title: string;
  topic: Topic;
  /** How the answers were checked. */
  checked: string;
  /** Shown in the banner. */
  label?: React.ReactNode;
  /** More cards after Practice. */
  children?: React.ReactNode;
}) {
  const mine = outline(title, topic);
  const formulas = topic.formulas.some((f) => f.tex) ? "Formulas" : "Key rules";
  const shown = parts.map((p) => (p.id === "formulas" ? { ...p, label: formulas } : p)).filter(({ id }) => (id !== "formulas" && id !== "shortcuts" && id !== "traps") || topic[id].length > 0);

  return (
    <>
      <div className="mesh on-mesh px-4 pb-24 pt-28 sm:px-6 sm:pb-28 sm:pt-36">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-4xl font-semibold sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-[24rem] text-lg leading-relaxed">{topic.summary}</p>
          {label}
          <TopicStart topic={mine} />
        </div>
      </div>

      <div className="px-4 pb-20 sm:px-6">
      <div className="mx-auto -mt-14 grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <SectionNav parts={shown} />

        <div className="grid min-w-0 grid-cols-1 gap-6 max-lg:[&_[id]]:scroll-mt-14">
          <Card id="concept" aria-labelledby="concept-title">
            <h2 id="concept-title" className="text-3xl font-semibold">Concept</h2>
            <div className="mt-6 grid max-w-[68ch] gap-8">
              {topic.concept.map((c) => (
                <div key={c.title} id={anchor(c.title)}>
                  <h3 className="text-xl font-semibold">{c.title}</h3>
                  {c.body.map((b) => (
                    <Rich key={b} text={b} className="mt-2.5" />
                  ))}
                  {c.code && <GivenBlock given={{ code: c.code }} />}
                </div>
              ))}
              {topic.examples.map((e) => (
                <div key={e.question} className="rounded-inner bg-sunken p-5 sm:p-6">
                  <h3 className="text-lg font-semibold">Worked example</h3>
                  {e.given && <GivenBlock given={e.given} />}
                  <Rich text={e.question} className="mt-2" />
                  <ol className="mt-4 grid list-decimal gap-2 pl-5 marker:font-medium">
                    {e.steps.map((s) => (
                      <li key={s} className="pl-1"><Rich as="span" text={s} /></li>
                    ))}
                  </ol>
                  <Rich text={`Answer: ${e.answer}`} className="mt-4 font-semibold" />
                </div>
              ))}
            </div>
          </Card>

          {topic.formulas.length > 0 && <Card id="formulas" aria-labelledby="formulas-title">
            <h2 id="formulas-title" className="text-3xl font-semibold">{formulas}</h2>
            <dl className="mt-4 divide-y divide-line">
              {topic.formulas.map((f) => (
                <div key={f.name} id={anchor(f.name)} className="grid gap-x-8 gap-y-3 py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center">
                  <dt>
                    <span className="block font-semibold">{f.name}</span>
                    <span className="block text-[0.9375rem] text-muted">{f.note}</span>
                  </dt>
                  {f.tex ? (
                    <dd className="min-w-0"><ScrollBox html={math(f.tex, true)} label={`${f.name}, formula`} /></dd>
                  ) : (
                    <dd><Rich as="span" text={f.rule!} /></dd>
                  )}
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
          </Card>}

          {topic.shortcuts.length > 0 && <Card id="shortcuts" aria-labelledby="shortcuts-title">
            <h2 id="shortcuts-title" className="text-3xl font-semibold">Shortcuts</h2>
            <div className="mt-4 divide-y divide-line">
              {topic.shortcuts.map((s) => (
                <div key={s.name} id={anchor(s.name)} className="grid gap-2.5 py-6 last:pb-0 *:max-w-[68ch]">
                  <h3 className="text-xl font-semibold">{s.name}</h3>
                  <Rich text={s.how} />
                  <Rich text={`**Example.** ${s.example}`} />
                  <Rich text={`**When it works.** ${s.limits}`} className="text-muted" />
                </div>
              ))}
            </div>
          </Card>}

          {topic.traps.length > 0 && <Card id="traps" aria-labelledby="traps-title">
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
          </Card>}

          <Card id="practice" aria-labelledby="practice-title">
            <h2 id="practice-title" className="text-3xl font-semibold">Practice</h2>
            <p className="mt-3 max-w-[60ch] text-muted">{checked}</p>
            <LevelList topic={mine} />
          </Card>
          {children}
        </div>
      </div>
      </div>
    </>
  );
}
