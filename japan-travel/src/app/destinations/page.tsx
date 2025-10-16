import Link from "next/link";
import { listGuides } from "@/lib/md";

export const dynamic = "force-static";

export default async function DestinationsPage() {
  const guides = listGuides();
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Destinations</h1>
      <p className="mt-2 text-gray-600 max-w-2xl">
        Explore our growing library of city guides and local recommendations.
      </p>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {guides.map((g) => (
          <Link key={g.slug} href={`/destinations/${g.slug}`} className="rounded-lg border p-4 hover:bg-gray-50">
            <h3 className="font-semibold">{g.name}</h3>
            {g.city && <p className="text-sm text-gray-600">{g.city}</p>}
          </Link>
        ))}
      </div>
    </div>
  );
}
