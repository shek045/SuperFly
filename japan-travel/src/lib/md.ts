import fs from "node:fs";
import path from "node:path";

export type Guide = {
  slug: string;
  name: string;
  city?: string;
  heroImage?: string;
  content: string;
};

const contentDir = path.join(process.cwd(), "src", "content", "destinations");

export function listGuides(): Guide[] {
  if (!fs.existsSync(contentDir)) return [];
  const files = fs.readdirSync(contentDir).filter((f) => f.endsWith(".md"));
  return files.map((file) => readGuide(file.replace(/\.md$/, ""))).filter(Boolean) as Guide[];
}

export function readGuide(slug: string): Guide | null {
  const filePath = path.join(contentDir, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  const match = raw.match(/^---[\s\S]*?---/);
  const meta: Record<string, string> = {};
  let content = raw;
  if (match) {
    const fm = match[0];
    content = raw.slice(fm.length).trimStart();
    fm
      .replace(/^---|---$/g, "")
      .split(/\n/)
      .map((l) => l.trim())
      .filter(Boolean)
      .forEach((line) => {
        const [k, ...rest] = line.split(":");
        if (!k) return;
        meta[k.trim()] = rest.join(":").trim();
      });
  }
  return {
    slug: (meta.slug as string) || slug,
    name: (meta.name as string) || slug,
    city: meta.city as string | undefined,
    heroImage: meta.heroImage as string | undefined,
    content,
  };
}
