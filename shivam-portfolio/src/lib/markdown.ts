import { Marked, type Token } from "marked";

function headingId(text: string) {
  return text
    .toLowerCase()
    .normalize("NFKC")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
}

function plain(token: Token): string {
  if (token.type === "html") return token.raw.replace(/<[^>]*>/g, " ");
  if (token.type === "list") return token.items.map(plain).join(" ");
  if ("tokens" in token && Array.isArray(token.tokens))
    return token.tokens.map(plain).join("");
  return "text" in token && typeof token.text === "string"
    ? token.text
    : token.raw;
}

export function readMarkdown(body: string, documentId: string) {
  const used = new Set<string>();
  const anchors = new Map<Token, string>();
  const sections = [{ heading: "", id: "overview", text: "" }];
  const renderer = new Marked({
    renderer: {
      heading(token) {
        const id = anchors.get(token);
        const attribute = id ? ` id="${id}"` : "";
        return `<h${token.depth}${attribute}>${this.parser.parseInline(token.tokens)}</h${token.depth}>\n`;
      },
    },
    async: false,
  });
  const tokens = renderer.lexer(body);
  for (const token of tokens) {
    if (token.type === "heading") {
      const heading = plain(token).trim();
      const base = documentId + "-" + (headingId(heading) || "section");
      let id = base;
      for (let count = 2; used.has(id); count++) id = base + "-" + count;
      used.add(id);
      anchors.set(token, id);
      sections.push({ heading, id, text: "" });
    } else {
      sections.at(-1)!.text += " " + plain(token);
    }
  }
  return {
    html: renderer.parser(tokens),
    sections: sections.map((section) => ({
      ...section,
      text: section.text.replace(/\s+/g, " ").trim(),
    })),
  };
}
