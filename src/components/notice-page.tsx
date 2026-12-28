import { ButtonLink } from "./ui";

/** A message on the gradient, for pages with nothing else to show. */
export function NoticePage({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="mesh on-mesh min-h-dvh px-4 pt-32 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-semibold">{title}</h1>
        <p className="mt-3 max-w-[34rem] text-lg leading-relaxed">{text}</p>
        {children}
      </div>
    </div>
  );
}

export const Offline = () => (
  <NoticePage title="This topic can’t load right now" text="AI topics are kept in a database that isn’t answering. Try again in a minute. The built-in topics don’t need it.">
    <ButtonLink variant="onMesh" className="mt-7" href="/topics">
      See all topics
    </ButtonLink>
  </NoticePage>
);
