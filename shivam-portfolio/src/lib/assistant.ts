import { z } from "zod";
import { isSearchable, search, type Passage } from "./search";

export const questionLimit = 600;
export const historyLimit = 3;
const question = z.string().trim().min(1).max(questionLimit);
export const assistantRequest = z.strictObject({
  question,
  history: z.array(question).max(historyLimit),
});
export type AssistantRequest = z.infer<typeof assistantRequest>;

export type Citation = Omit<Passage, "keywords"> & { excerpt?: string };
export type AssistantReply = {
  mode: "grounded" | "local" | "insufficient";
  citations: Citation[];
};

const followUp =
  /^(?:(?:and|what about|how about|tell me more about)\s+)|\b(it|its|they|them|that|those|their)\b/i;

function stripReferences(prompt: string) {
  return prompt
    .replace(
      /^(?:and\s+)?(?:what about|how about|tell me more about)\s+|^and\s+/i,
      "",
    )
    .replace(/\b(it|its|they|them|that|those|their)\b/gi, "");
}

export function retrieve(index: Passage[], input: AssistantRequest) {
  if (!isSearchable(input.question)) return [];
  if (!followUp.test(input.question)) return search(index, input.question);

  const focusedQuestion = stripReferences(input.question);
  const direct = search(index, focusedQuestion);
  for (const previous of [...input.history].reverse()) {
    const previousPaths = new Set(
      search(index, stripReferences(previous)).map((p) => p.path.split("#")[0]),
    );
    if (previousPaths.size !== 1) continue;
    const scoped = search(
      index.filter((p) => previousPaths.has(p.path.split("#")[0])),
      focusedQuestion,
    );
    return scoped.length ? scoped : direct;
  }
  return direct;
}

export function cite({ id, path, heading, title, text }: Passage): Citation {
  return { id, path, heading, title, text };
}

const sentenceSegmenter = new Intl.Segmenter("en", { granularity: "sentence" });
export function evidenceSentences(passage: Passage): string[] {
  let remaining = 2_000;
  const sentences = [];
  for (const { segment } of sentenceSegmenter.segment(passage.text)) {
    if (segment.length > remaining) break;
    remaining -= segment.length;
    sentences.push(segment);
  }
  return sentences;
}

const selectionSchema = z.strictObject({
  status: z.enum(["supported", "insufficient"]),
  passages: z
    .array(
      z.strictObject({
        source: z.number().int().nonnegative(),
        first: z.number().int().nonnegative(),
        last: z.number().int().nonnegative(),
      }),
    )
    .max(4),
});

export async function answer(
  hits: Passage[],
  select: () => Promise<unknown>,
): Promise<AssistantReply> {
  if (!hits.length) return { mode: "insufficient", citations: [] };
  try {
    const selection = selectionSchema.parse(await select());
    if (
      selection.status === "insufficient" &&
      selection.passages.length === 0
    ) {
      return { mode: "insufficient", citations: [] };
    }
    if (selection.status !== "supported" || !selection.passages.length) {
      throw new Error("Invalid evidence selection");
    }

    const used = new Set<number>();
    const citations = selection.passages.map(({ source, first, last }) => {
      const passage = hits[source];
      if (!passage || used.has(source))
        throw new Error("Invalid evidence source");
      used.add(source);
      const sentences = evidenceSentences(passage);
      if (first > last || last >= sentences.length)
        throw new Error("Invalid sentence range");
      // Keep a reported quantitative result together with the conditions of its evaluation.
      const excerpt = /\d+(?:\.\d+)?\s*%|percentage points/i.test(passage.text)
        ? passage.text
        : sentences
            .slice(first, last + 1)
            .join("")
            .trim();
      return { ...cite(passage), excerpt };
    });
    return { mode: "grounded", citations };
  } catch {
    return { mode: "local", citations: hits.map(cite) };
  }
}
