import { listGuides } from "@/lib/md";

export async function GET() {
  const base = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  const urls = ["/", "/itinerary", "/destinations", "/contact"].concat(
    listGuides().map((g) => `/destinations/${g.slug}`)
  );
  const items = urls
    .map((u) => `<url><loc>${base}${u}</loc><changefreq>weekly</changefreq></url>`) 
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${items}</urlset>`;
  return new Response(xml, { headers: { "content-type": "application/xml" } });
}
