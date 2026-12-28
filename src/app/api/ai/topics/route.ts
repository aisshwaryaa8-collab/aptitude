import { randomUUID } from "node:crypto";
import { after } from "next/server";
import * as z from "zod";
import { checkTopic, writeTopic } from "@/lib/ai/check";
import { AiError } from "@/lib/ai/gemini";
import { MAX_NAME, topicSlug } from "@/lib/ai/names";
import { access, database, logFailure, models, NO_DATABASE, refuse } from "@/lib/ai/server";
import { claimTopic, dropClaim, failTopic, listTopics, publishTopic, saveDraft } from "@/lib/ai/store";

export const maxDuration = 300;

/** Every AI topic that is ready. */
export async function GET() {
  try {
    return Response.json(await listTopics(await database()));
  } catch (e) {
    logFailure("list", e);
    return Response.json([]); // The page works without this list.
  }
}

const Body = z.object({ name: z.string().trim().min(2).max(MAX_NAME) });

/** Starts writing a topic and answers at once. The page then asks for its state until it is ready. */
export async function POST(request: Request) {
  const body = Body.safeParse(await request.json().catch(() => null));
  const slug = body.success ? topicSlug(body.data.name) : null;
  if (!body.success || !slug) return refuse({ code: "input", status: 400, message: `Type a topic name, up to ${MAX_NAME} characters.` });

  const claim = randomUUID();
  const sql = await database().catch((e) => logFailure("topic", e));
  if (!sql) return refuse(NO_DATABASE);
  let job;
  try {
    job = await claimTopic(sql, slug, body.data.name, claim);
  } catch (e) {
    logFailure("claim", e);
    return refuse(NO_DATABASE);
  }
  if (!job) return Response.json({ slug }); // Ready, or already being written for someone else.

  const pass = await access(request);
  if (!pass.ok) {
    await dropClaim(sql, slug, claim).catch((e) => logFailure("drop", e));
    return refuse(pass);
  }

  after(async () => {
    try {
      const { write, check } = models(pass.key);
      let { draft } = job;
      if (!draft) {
        draft = await writeTopic(body.data.name, write);
        if (!draft) return await failTopic(sql, slug, claim, "unsuitable");
        await saveDraft(sql, slug, claim, draft);
      }
      await publishTopic(sql, slug, claim, await checkTopic(slug, draft, check));
    } catch (e) {
      logFailure("topic", e);
      await pass.refund();
      const kind = e instanceof AiError ? e.kind : "bad-output";
      await failTopic(sql, slug, claim, kind).catch((x) => logFailure("fail", x));
    }
  });
  return Response.json({ slug }, { status: 202 });
}

