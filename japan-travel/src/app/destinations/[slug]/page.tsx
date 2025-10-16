import { readGuide } from "@/lib/md";
import { notFound } from "next/navigation";

export const dynamic = "force-static";

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = readGuide(slug);
  if (!guide) return notFound();
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">{guide.name}</h1>
      <article className="prose prose-neutral mt-6" dangerouslySetInnerHTML={{ __html: markdownToHtml(guide.content) }} />
    </div>
  );
}

function markdownToHtml(md: string): string {
  // Very small markdown to HTML converter for headings and lists
  const lines = md.split(/\n/);
  const html: string[] = [];
  let inList = false;
  for (const line of lines) {
    if (line.startsWith("# ")) {
      if (inList) {
        html.push("</ul>");
        inList = false;
      }
      html.push(`<h1>${escapeHtml(line.slice(2))}</h1>`);
    } else if (line.startsWith("- ")) {
      if (!inList) {
        html.push("<ul>");
        inList = true;
      }
      html.push(`<li>${escapeHtml(line.slice(2))}</li>`);
    } else if (line.trim().length === 0) {
      if (inList) {
        html.push("</ul>");
        inList = false;
      }
      html.push("<p></p>");
    } else {
      if (inList) {
        html.push("</ul>");
        inList = false;
      }
      html.push(`<p>${escapeHtml(line)}</p>`);
    }
  }
  if (inList) html.push("</ul>");
  return html.join("\n");
}

function escapeHtml(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
