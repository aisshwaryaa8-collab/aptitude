import * as z from "zod";

/** What went wrong, in terms the site can explain. Never carries Google's text or the key. */
export type AiErrorKind = "quota" | "busy" | "key" | "blocked" | "bad-output" | "timeout" | "offline";

export class AiError extends Error {
  constructor(readonly kind: AiErrorKind, readonly status = 0) {
    super(`AI request failed: ${kind}${status ? ` (${status})` : ""}`);
  }
}

const ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/interactions";

export type AskOptions<S extends z.ZodType> = {
  system: string;
  input: string;
  schema: S;
  /** Lets the model run Python to work things out. */
  code?: boolean;
  thinking: "low" | "medium" | "high";
  maxTokens: number;
  timeoutMs: number;
};

export type Ask = <S extends z.ZodType>(options: AskOptions<S>) => Promise<z.infer<S>>;

function errorKind(status: number, code: string, message: string): AiErrorKind {
  if (status === 429) return /quota_exceeded/.test(code) || /per ?day|daily/i.test(message) ? "quota" : "busy";
  if (status === 401 || status === 403 || (status === 400 && /api[ _]?key/i.test(message))) return "key";
  if (/safety|prohibited|blocklist|blocked|recitation|spii/.test(code)) return "blocked";
  if (status === 504 || status === 408) return "timeout";
  return status >= 500 ? "offline" : "bad-output";
}

type Step = { type?: string; content?: { type?: string; text?: string }[] };
type Reply = { status?: string; steps?: Step[]; error?: { code?: unknown; message?: unknown } };

/** The text of the model's last message. */
export function replyText(reply: Reply): string {
  const last = reply.steps?.findLast((s) => s.type === "model_output" && s.content?.some((c) => c.text));
  return last?.content?.map((c) => c.text ?? "").join("") ?? "";
}

export function parseReply<S extends z.ZodType>(text: string, schema: S): z.infer<S> {
  try {
    const start = text.indexOf("{");
    return schema.parse(JSON.parse(text.slice(start, text.lastIndexOf("}") + 1)));
  } catch {
    throw new AiError("bad-output");
  }
}

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

/** Asks one Gemini model for JSON in the shape of `schema`. */
export const gemini =
  (key: string, model: string): Ask =>
  async ({ system, input, schema, code, thinking, maxTokens, timeoutMs }) => {
    const shape: Record<string, unknown> = { ...z.toJSONSchema(schema, { io: "input" }) };
    delete shape.$schema;
    const signal = AbortSignal.timeout(timeoutMs);
    const body = JSON.stringify({
      model,
      system_instruction: system,
      input,
      ...(code && { tools: [{ type: "code_execution" }] }),
      response_format: { type: "text", mime_type: "application/json", schema: shape },
      generation_config: { thinking_level: thinking, max_output_tokens: maxTokens },
      store: false, // Google keeps no retrievable copy.
    });

    for (let attempt = 1; ; attempt++) {
      let reply: Reply;
      try {
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": key },
          body,
          signal,
          cache: "no-store",
        });
        reply = (await res.json().catch(() => ({}))) as Reply;
        if (!res.ok) throw new AiError(errorKind(res.status, String(reply.error?.code ?? ""), String(reply.error?.message ?? "")), res.status);
      } catch (e) {
        const error = e instanceof AiError ? e : new AiError(signal.aborted ? "timeout" : "offline");
        // Overload usually passes in a moment, so try once more.
        if (error.kind !== "offline" || attempt > 1) throw error;
        await wait(1500 + Math.random() * 1000);
        continue;
      }
      if (reply.status !== "completed") throw new AiError("bad-output");
      return parseReply(replyText(reply), schema);
    }
  };

/**
 * Brings in a second model when the first fails for a reason on Google's side, or
 * is still silent after a third of its time. The first good reply wins.
 */
export const withBackup =
  (main: Ask, backup: Ask): Ask =>
  (options) =>
    new Promise((resolve, reject) => {
      const patience = options.timeoutMs * 0.3;
      const started = Date.now();
      let backupFailed = false, mainError: unknown;
      let begun = false;
      const begin = () => {
        if (begun) return;
        begun = true;
        clearTimeout(timer);
        backup({ ...options, timeoutMs: Math.max(1000, options.timeoutMs - (Date.now() - started)) }).then(resolve, () => {
          backupFailed = true;
          if (mainError) reject(mainError);
        });
      };
      const timer = setTimeout(begin, patience);
      main(options).then(
        (reply) => {
          begun = true;
          clearTimeout(timer);
          resolve(reply);
        },
        (error) => {
          mainError = error;
          // A bad key or a blocked question fails the same way on any model.
          if (backupFailed || (error instanceof AiError && (error.kind === "key" || error.kind === "blocked"))) {
            clearTimeout(timer);
            reject(error);
          } else begin();
        },
      );
    });
