"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const [token, setToken] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  function login(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return setError("Enter token");
    localStorage.setItem("adminToken", token);
    router.push("/admin");
  }

  return (
    <div className="mx-auto max-w-sm px-4 sm:px-6 py-16">
      <h1 className="text-2xl font-semibold tracking-tight">Admin login</h1>
      <form onSubmit={login} className="mt-6 grid gap-4">
        <input
          placeholder="Enter admin token"
          className="w-full rounded-md border px-3 py-2"
          value={token}
          onChange={(e) => setToken(e.target.value)}
        />
        <button className="rounded-md bg-black text-white px-4 py-2">Login</button>
        {error && <p className="text-sm text-red-600">{error}</p>}
      </form>
    </div>
  );
}
