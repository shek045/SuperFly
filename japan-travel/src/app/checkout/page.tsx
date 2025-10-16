"use client";
import { useState } from "react";

export default function CheckoutPage() {
  const [amount, setAmount] = useState(5000);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function startCheckout() {
    setLoading(true);
    setError(null);
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ amount }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) setError(data?.error ?? "Failed");
    else if (data.url) window.location.href = data.url;
  }

  return (
    <div className="mx-auto max-w-xl px-4 sm:px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Pay deposit</h1>
      <p className="mt-2 text-gray-600">
        A refundable deposit confirms your planning request and secures time on our
        calendar. It applies to any booking fees.
      </p>
      <div className="mt-6 grid gap-4">
        <label className="block text-sm font-medium">Amount (USD cents)</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(parseInt(e.target.value || "0", 10))}
          className="mt-1 w-full rounded-md border px-3 py-2"
        />
        <button
          onClick={startCheckout}
          disabled={loading}
          className="inline-flex items-center justify-center rounded-md bg-black text-white px-6 py-3 text-base font-medium hover:bg-black/90 disabled:opacity-60"
        >
          {loading ? "Redirecting..." : "Checkout with Stripe"}
        </button>
        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>
    </div>
  );
}
