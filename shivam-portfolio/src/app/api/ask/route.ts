import {
  answer,
  assistantRequest,
  retrieve,
  type AssistantReply,
} from "@/lib/assistant";
import {
  assistantConfig,
  reserveInference,
  selectPassages,
} from "@/lib/assistant-service";
import { index } from "@/lib/passages";

export const runtime = "nodejs";
export const maxDuration = 15;

const maxBytes = 16_384;

async function body(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return;
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let text = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return JSON.parse(text + decoder.decode());
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel();
        return;
      }
      text += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}
function reply(result: AssistantReply) {
  return Response.json(result, { headers: { "Cache-Control": "no-store" } });
}
const local: AssistantReply = { mode: "local", citations: [] };

export async function POST(request: Request) {
  const settings = assistantConfig();
  if (!settings) return reply(local);
  const origin = request.headers.get("origin");
  if (
    (origin && origin !== new URL(request.url).origin) ||
    request.headers.get("content-type")?.split(";")[0] !== "application/json"
  ) {
    return new Response(null, { status: 415 });
  }
  try {
    const input = assistantRequest.safeParse(await body(request));
    if (!input.success) return new Response(null, { status: 400 });

    const hits = retrieve(index, input.data);
    const signal = AbortSignal.any([
      request.signal,
      AbortSignal.timeout(8_000),
    ]);
    return reply(
      await answer(hits, async () => {
        if (
          !(await reserveInference(
            settings,
            AbortSignal.any([signal, AbortSignal.timeout(1_500)]),
          ))
        ) {
          throw new Error("Inference budget unavailable");
        }
        return selectPassages(settings, input.data, hits, signal);
      }),
    );
  } catch {
    return new Response(null, { status: 400 });
  }
}
