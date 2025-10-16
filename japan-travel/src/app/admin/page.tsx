"use client";
import { useEffect, useState } from "react";

type LeadRow = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  country?: string | null;
  tripStart?: string | null;
  tripEnd?: string | null;
  partySize?: number | null;
  budget?: string | null;
  status: string;
  source?: string | null;
};

export default function AdminDashboard() {
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      setError("Missing admin token. Log in.");
      return;
    }
    fetch("/api/leads", { headers: { authorization: `Bearer ${token}` } })
      .then(async (r) => {
        if (!r.ok) throw new Error((await r.json())?.error || "Failed");
        return r.json();
      })
      .then((data) => setLeads(data.leads as LeadRow[]))
      .catch((e) => setError(e.message));
  }, []);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Admin</h1>
      {error && <p className="mt-2 text-red-600">{error}</p>}
      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="py-2 pr-4">Date</th>
              <th className="py-2 pr-4">Name</th>
              <th className="py-2 pr-4">Email</th>
              <th className="py-2 pr-4">Trip Window</th>
              <th className="py-2 pr-4">Party</th>
              <th className="py-2 pr-4">Budget</th>
              <th className="py-2 pr-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((l) => (
              <tr key={l.id} className="border-b">
                <td className="py-2 pr-4">{new Date(l.createdAt).toLocaleDateString()}</td>
                <td className="py-2 pr-4">{l.name}</td>
                <td className="py-2 pr-4">{l.email}</td>
                <td className="py-2 pr-4">
                  {l.tripStart ? new Date(l.tripStart).toLocaleDateString() : ""}
                  {l.tripEnd ? ` – ${new Date(l.tripEnd).toLocaleDateString()}` : ""}
                </td>
                <td className="py-2 pr-4">{l.partySize ?? "-"}</td>
                <td className="py-2 pr-4">{l.budget ?? "-"}</td>
                <td className="py-2 pr-4">{l.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
