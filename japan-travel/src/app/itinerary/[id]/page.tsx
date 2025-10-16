import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function ItineraryDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const itinerary = await prisma.itinerary.findUnique({
    where: { id },
    include: { days: { orderBy: { dayNumber: "asc" } } },
  });
  if (!itinerary) return <div className="mx-auto max-w-3xl p-6">Not found</div>;

  return (
    <div className="mx-auto max-w-3xl p-6">
      <Link href="/itinerary" className="text-sm text-gray-600">← Back</Link>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">{itinerary.title}</h1>
      <p className="mt-1 text-gray-600">
        {itinerary.numDays} days{itinerary.budget ? ` · ${itinerary.budget.toLowerCase()}` : ""}
      </p>

      <div className="mt-8 grid gap-6">
        {itinerary.days.map((d) => (
          <div key={d.id} className="rounded-lg border p-4">
            <h3 className="font-semibold">Day {d.dayNumber}{d.city ? ` · ${d.city}` : ""}</h3>
            {d.summary && <p className="mt-1 text-gray-700">{d.summary}</p>}
            {Array.isArray(d.activities) && d.activities.length > 0 && (
              <ul className="mt-2 list-disc list-inside text-gray-700">
                {d.activities.map((a: unknown, i: number) => (
                  <li key={i}>{String(a)}</li>
                ))}
              </ul>
            )}
            <div className="mt-2 text-sm text-gray-600 grid sm:grid-cols-3 gap-2">
              {d.meals && <div>Meals: {d.meals}</div>}
              {d.transport && <div>Transport: {d.transport}</div>}
              {d.accommodation && <div>Stay: {d.accommodation}</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
