import { notFound } from "next/navigation";
import PreviewSample from "@/components/dashboard/PreviewSample";

export const dynamic = "force-dynamic";

export default function WritingEditorPreview() {
  if (process.env.VERCEL_ENV !== "preview") notFound();
  return <PreviewSample />;
}
