"use client";
import { useState } from "react";
import { z } from "zod";
import LeadForm from "@/components/LeadForm";

const schema = z.object({
  title: z.string().min(3),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  numDays: z.coerce.number().min(1),
  partySize: z.coerce.number().min(1).optional(),
  budget: z.enum(["BUDGET", "MID_RANGE", "LUXURY"]).optional(),
  interests: z.string().optional(),
});

export default function ItineraryBuilderPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Record<string, unknown> | unknown[] | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    const form = e.currentTarget;
    const formData = new FormData(form);
    const obj = Object.fromEntries(formData.entries());
    const parsed = schema.safeParse(obj);
    if (!parsed.success) {
      setLoading(false);
      setError(parsed.error.issues?.[0]?.message ?? "Invalid input");
      return;
    }

    const res = await fetch("/api/itinerary/generate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(parsed.data),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(data?.error ?? "Failed to generate itinerary");
    } else {
      setResult(data);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Plan your trip</h1>
      <p className="mt-2 text-gray-600 max-w-2xl">
        Describe your trip details. We&apos;ll generate a draft itinerary and follow up to
        customize it further.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-4 max-w-2xl">
        <div>
          <label className="block text-sm font-medium">Trip title</label>
          <input name="title" required className="mt-1 w-full rounded-md border px-3 py-2" />
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium">Start date</label>
            <input type="date" name="startDate" className="mt-1 w-full rounded-md border px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium">End date</label>
            <input type="date" name="endDate" className="mt-1 w-full rounded-md border px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium">Days</label>
            <input type="number" name="numDays" min={1} required className="mt-1 w-full rounded-md border px-3 py-2" />
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Party size</label>
            <input type="number" name="partySize" min={1} className="mt-1 w-full rounded-md border px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium">Budget</label>
            <select name="budget" className="mt-1 w-full rounded-md border px-3 py-2">
              <option value="">Select</option>
              <option value="BUDGET">Budget</option>
              <option value="MID_RANGE">Mid-range</option>
              <option value="LUXURY">Luxury</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium">Interests / must-dos</label>
          <input name="interests" className="mt-1 w-full rounded-md border px-3 py-2" />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center rounded-md bg-black text-white px-6 py-3 text-base font-medium hover:bg-black/90 disabled:opacity-60"
        >
          {loading ? "Generating..." : "Generate itinerary"}
        </button>
        {error && <p className="text-red-600 text-sm">{error}</p>}
      </form>

      {result !== null && (
        <div className="mt-12 grid gap-6">
          <h2 className="text-2xl font-semibold tracking-tight">Draft itinerary</h2>
          <pre className="rounded-lg border p-4 bg-gray-50 overflow-auto text-sm whitespace-pre-wrap">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}

      <div className="mt-16 max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-tight">Ready to book?</h2>
        <p className="mt-2 text-gray-600">
          Share your contact details and we&apos;ll prepare reservations and pricing.
        </p>
        <LeadForm source="itinerary" />
      </div>
    </div>
  );
}
