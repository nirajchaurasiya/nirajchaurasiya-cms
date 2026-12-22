import { notFound } from "next/navigation";
import BookPreviewSample from "@/components/dashboard/BookPreviewSample";
import PreviewSample from "@/components/dashboard/PreviewSample";

export const dynamic = "force-dynamic";

export default async function WritingEditorPreview({searchParams}: {searchParams: Promise<Record<string,string|string[]|undefined>>}) {
  if (process.env.VERCEL_ENV !== "preview") notFound();
  return (await searchParams).mode === "book" ? <BookPreviewSample /> : <PreviewSample />;
}
