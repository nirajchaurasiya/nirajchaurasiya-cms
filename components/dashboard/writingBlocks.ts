/** Canonical, ordered Writing-only bodies. Older CMS articles remain valid. */
export const blockKinds = ["paragraph", "heading", "quote", "list", "image", "link"] as const;
export type BlockKind = typeof blockKinds[number];
export type WritingBlock = {
  id: string;
  kind: BlockKind;
  text: string;
  role?: "opening" | "central-question";
  url?: string;
  alt?: string;
};
type LegacySection = { id: string; heading: string; body: string; points: string[] };

export function readWritingBlocks(value: unknown): WritingBlock[] | null {
  if (!Array.isArray(value)) return null;
  const ids = new Set<string>();
  const blocks: WritingBlock[] = [];
  for (const raw of value) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    const b = raw as Record<string, unknown>;
    if (typeof b.id !== "string" || !b.id || ids.has(b.id) ||
      typeof b.kind !== "string" || !blockKinds.includes(b.kind as BlockKind) || typeof b.text !== "string") return null;
    if (b.role !== undefined && !(b.role === "opening" && b.kind === "paragraph") && !(b.role === "central-question" && b.kind === "quote")) return null;
    if (b.url !== undefined && typeof b.url !== "string" || b.alt !== undefined && typeof b.alt !== "string") return null;
    ids.add(b.id);
    blocks.push({id:b.id,kind:b.kind as BlockKind,text:b.text,...(b.role ? {role:b.role as WritingBlock["role"]} : {}),...(typeof b.url==="string"?{url:b.url}:{}),...(typeof b.alt==="string"?{alt:b.alt}:{})});
  }
  return blocks;
}

export function legacyToWritingBlocks(opening: string, question: string, sections: LegacySection[]): WritingBlock[] {
  const blocks: WritingBlock[] = [];
  if (opening) blocks.push({id:"opening",kind:"paragraph",role:"opening",text:opening});
  if (question) blocks.push({id:"central-question",kind:"quote",role:"central-question",text:question});
  for (const section of sections) {
    if(section.heading) blocks.push({id:`${section.id}-heading`,kind:"heading",text:section.heading});
    section.body.split(/\r?\n[ \t]*\r?\n/).filter(text=>text.trim()).forEach((text,i)=>blocks.push({id:`${section.id}-body-${i}`,kind:"paragraph",text}));
    if(section.points.length) blocks.push({id:`${section.id}-list`,kind:"list",text:section.points.join("\n")});
  }
  return blocks.length ? blocks : [{id:"opening",kind:"paragraph",role:"opening",text:""}];
}

/** Keep the old hero/question/section fields as a compatible projection. */
export function writingBlocksToLegacy(blocks: WritingBlock[]) {
  const opening = blocks.find(b=>b.role==="opening")?.text ?? "";
  const centralQuestion = blocks.find(b=>b.role==="central-question")?.text ?? "";
  const sections = blocks.filter(b=>!b.role).map(b=>({
    id:b.id,heading:b.kind==="heading"?b.text:"",
    body:b.kind==="paragraph"||b.kind==="quote"?b.text:b.kind==="image"||b.kind==="link"?[b.text,b.alt,b.url].filter(Boolean).join("\n"):"",
    points:b.kind==="list"?b.text.split(/\r?\n/).map(s=>s.trim()).filter(Boolean):[],
  }));
  return {opening,centralQuestion,sections};
}

export function writingBlockUrl(value?: string, image = false) {
  if (!value) return null;
  const url = value.trim();
  if (!url || /[\u0000-\u0020\u007f\\]/.test(url)) return null;
  if (!image && url.startsWith("/") && !url.startsWith("//")) return url;
  try {
    const parsed = new URL(url);
    if (parsed.username || parsed.password) return null;
    return parsed.protocol === "https:" || (!image && parsed.protocol === "http:") ? parsed.href : null;
  } catch { return null; }
}
