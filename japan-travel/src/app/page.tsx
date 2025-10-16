import Link from "next/link";
import LeadForm from "@/components/LeadForm";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
      <section className="text-center">
        <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight">
          Personalized Japan Travel Planning
        </h1>
        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          Custom itineraries crafted by experts with local insight. Save time, avoid
          tourist traps, and travel confidently across Japan.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/itinerary"
            className="inline-flex items-center justify-center rounded-md bg-black text-white px-6 py-3 text-base font-medium hover:bg-black/90"
          >
            Plan your trip
          </Link>
          <Link
            href="/destinations"
            className="inline-flex items-center justify-center rounded-md border px-6 py-3 text-base font-medium hover:bg-gray-50"
          >
            Explore destinations
          </Link>
        </div>
      </section>

      <section className="mt-24 grid sm:grid-cols-3 gap-8">
        <div className="p-6 rounded-lg border">
          <h3 className="font-semibold text-lg">Tailored Itineraries</h3>
          <p className="mt-2 text-gray-600">
            We design routes around your dates, budget, and interests.
          </p>
        </div>
        <div className="p-6 rounded-lg border">
          <h3 className="font-semibold text-lg">Local Knowledge</h3>
          <p className="mt-2 text-gray-600">
            Neighborhood guides, transit tips, and reservations sorted.
          </p>
        </div>
        <div className="p-6 rounded-lg border">
          <h3 className="font-semibold text-lg">Concierge Support</h3>
          <p className="mt-2 text-gray-600">
            Optional on-trip chat assistance for peace of mind.
          </p>
        </div>
      </section>

      <section className="mt-24 max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-tight">Get started</h2>
        <p className="mt-2 text-gray-600">
          Share a few details and we will follow up with a draft itinerary.
        </p>
        <LeadForm source="home" />
      </section>
    </div>
  );
}
