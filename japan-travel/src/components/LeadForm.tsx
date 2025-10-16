"use client";
import { useState } from "react";

type Props = { source?: string };

export default function LeadForm({ source = "home" }: Props) {
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    const formData = new FormData(e.currentTarget);
    formData.set("source", source);
    const res = await fetch("/api/leads", { method: "POST", body: formData });
    const data = await res.json().catch(() => ({}));
    setLoading(false);
    if (res.ok) {
      setStatus("Thanks! We'll be in touch within 24 hours.");
      (e.target as HTMLFormElement).reset();
    } else {
      setStatus(data?.error ?? "Something went wrong.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input name="name" required className="mt-1 w-full rounded-md border px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input type="email" name="email" required className="mt-1 w-full rounded-md border px-3 py-2" />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Trip start</label>
          <input type="date" name="tripStart" className="mt-1 w-full rounded-md border px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Trip end</label>
          <input type="date" name="tripEnd" className="mt-1 w-full rounded-md border px-3 py-2" />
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
        <label className="block text-sm font-medium">Interests</label>
        <input name="interests" placeholder="e.g. food, anime, temples" className="mt-1 w-full rounded-md border px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm font-medium">Notes</label>
        <textarea name="notes" rows={4} className="mt-1 w-full rounded-md border px-3 py-2" />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="marketingOptIn" className="h-4 w-4" /> I agree to receive updates
      </label>
      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center justify-center rounded-md bg-black text-white px-6 py-3 text-base font-medium hover:bg-black/90 disabled:opacity-60"
      >
        {loading ? "Submitting..." : "Request itinerary"}
      </button>
      {status && <p className="text-sm text-green-600">{status}</p>}
    </form>
  );
}
