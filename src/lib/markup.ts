// Answers are written with a tiny markup: **bold** and [label](href).

export type Segment = { kind: "text" | "bold" | "link"; text: string; href?: string };

const pattern = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;

export function parse(paragraph: string): Segment[] {
  const segments: Segment[] = [];
  let last = 0;
  for (const match of paragraph.matchAll(pattern)) {
    if (match.index > last) segments.push({ kind: "text", text: paragraph.slice(last, match.index) });
    if (match[1]) segments.push({ kind: "bold", text: match[1] });
    else segments.push({ kind: "link", text: match[2], href: match[3] });
    last = match.index + match[0].length;
  }
  if (last < paragraph.length) segments.push({ kind: "text", text: paragraph.slice(last) });
  return segments;
}

/** Splits text into words that keep their trailing whitespace, so joining them restores the original. */
export const words = (text: string) => text.match(/\S+\s*|\s+/g) ?? [];

export const countWords = (paragraphs: string[]) =>
  paragraphs.reduce((sum, p) => sum + parse(p).reduce((n, s) => n + words(s.text).length, 0), 0);

export const plainText = (paragraphs: string[]) =>
  paragraphs.map((p) => parse(p).map((s) => s.text).join("")).join("\n\n");
