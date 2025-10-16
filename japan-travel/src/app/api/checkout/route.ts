import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { prisma } from "@/lib/prisma";

function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("Stripe secret not set");
  return new Stripe(key, { apiVersion: "2025-09-30.clover" });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { amount, currency = "usd", leadId, itineraryId } = body as {
      amount: number;
      currency?: string;
      leadId?: string;
      itineraryId?: string;
    };

    if (!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
      throw new Error("Stripe publishable key not set");
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency,
            product_data: { name: "Trip planning deposit" },
            unit_amount: amount,
          },
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"}/cancelled`,
      metadata: { leadId: leadId ?? "", itineraryId: itineraryId ?? "" },
    });

    if (!session.url) throw new Error("Failed to create session");

    await prisma.payment.create({
      data: {
        amount,
        currency,
        status: "PENDING",
        stripeSessionId: session.id,
        leadId,
        itineraryId,
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
