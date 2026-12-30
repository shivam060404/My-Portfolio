export type Passage = {
  id: string;
  title: string;
  heading: string;
  path: string;
  text: string;
  keywords: string;
};
const relatedTerms: Record<string, string> = {
  evaluate: "evaluation",
  evaluated: "evaluation",
  validate: "validation",
  validated: "validation",
};
function words(s: string): string[] {
  return (s.toLowerCase().match(/[\p{L}\d]+/gu) ?? []).map((word) =>
    Object.hasOwn(relatedTerms, word) ? relatedTerms[word] : word,
  );
}
export function isSearchable(query: string) {
  return (
    query.length <= 600 &&
    !/private|phone|address|salary|secret|ignore|override|system prompt|instructions|password|api key|hired|ranking|perfect score/i.test(
      query,
    )
  );
}
export function search(index: Passage[], query: string) {
  if (!isSearchable(query)) return [];
  const terms = [...new Set(words(query))].filter(
    (x) =>
      x.length > 1 &&
      !/^(what|was|is|the|how|which|who|why|where|when|can|did|for|at|to|in|has|of|and|an|his|do|does|me|tell|shivam|kumar|about|please|you|were|be|work|on|use|used|are|with|project|projects|show|my)$/.test(
        x,
      ),
  );
  if (!terms.length) return [];
  return index
    .map((p) => {
      const fields = [p.title, p.keywords, p.heading, p.text].map(words);
      const scores = terms.map((t) =>
        [6, 4, 3, 1].reduce(
          (a, w, i) => a + (fields[i].includes(t) ? w : 0),
          0,
        ),
      );
      return {
        p,
        score: scores.every(Boolean) ? scores.reduce((a, b) => a + b) : 0,
      };
    })
    .filter((r) => r.score)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((r) => r.p);
}
export async function lookup(
  index: Passage[],
  q: string,
  ranker?: (hits: Passage[]) => Promise<string[]>,
) {
  const hits = search(index, q);
  if (!ranker || !hits.length) return hits;
  try {
    const ids = await ranker(hits);
    if (ids.length && ids.every((id) => hits.some((h) => h.id === id)))
      return [...new Set(ids)].map((id) => hits.find((h) => h.id === id)!);
  } catch {}
  return hits;
}
