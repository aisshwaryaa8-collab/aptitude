import * as z from "zod";
import { richOrPlain, solve } from "@/lib/ai/check";
import { AiError } from "@/lib/ai/gemini";
import { MAX_QUESTION } from "@/lib/ai/names";
import { access, explain, logFailure, models, refuse } from "@/lib/ai/server";

export const maxDuration = 150;

const Body = z.object({ question: z.string().trim().min(10).max(MAX_QUESTION) });

/** Solves one question twice. Nothing about the question is stored or logged. */
export async function POST(request: Request) {
  const body = Body.safeParse(await request.json().catch(() => null));
  if (!body.success) return refuse({ code: "input", status: 400, message: `Paste one full question, up to ${MAX_QUESTION} characters.` });
  const pass = await access(request);
  if (!pass.ok) return refuse(pass);

  try {
    const r = await solve(body.data.question, models(pass.key));
    if (r.kind === "unsolvable") return Response.json({ kind: r.kind, problem: r.problem && richOrPlain(r.problem) });
    return Response.json({
      ...r,
      answer: richOrPlain(r.answer),
      other: r.other && richOrPlain(r.other),
      steps: r.steps.map(richOrPlain),
      shortcut: r.shortcut && richOrPlain(r.shortcut),
    });
  } catch (e) {
    logFailure("solve", e);
    await pass.refund();
    return refuse(explain(e instanceof AiError ? e.kind : "bad-output", pass.own));
  }
}
