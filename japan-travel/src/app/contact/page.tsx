import LeadForm from "@/components/LeadForm";

export const metadata = {
  title: "Contact — Nihon Journeys",
  description: "Tell us about your Japan trip and we'll plan it for you.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Contact us</h1>
      <p className="mt-2 text-gray-600">
        Tell us about your trip to Japan and we&apos;ll follow up with next steps.
      </p>
      <LeadForm source="contact" />
    </div>
  );
}
