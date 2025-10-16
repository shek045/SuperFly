import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { Prisma as PrismaNS } from "@/generated/prisma";
import { leadInputSchema, parseLeadFormData } from "@/lib/validation";

export async function POST(req: NextRequest) {
  try {
    let input;
    const contentType = req.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
      const json = await req.json();
      input = leadInputSchema.parse(json);
    } else {
      const formData = await req.formData();
      input = parseLeadFormData(formData);
    }

    const tripStart = input.tripStart ? new Date(input.tripStart) : undefined;
    const tripEnd = input.tripEnd ? new Date(input.tripEnd) : undefined;

    const lead = await prisma.lead.create({
      data: {
        name: input.name,
        email: input.email,
        phone: input.phone,
        country: input.country,
        tripStart,
        tripEnd,
        partySize: input.partySize,
        budget: input.budget,
        interests: (input.interests as PrismaNS.InputJsonValue) ?? undefined,
        notes: input.notes,
        marketingOptIn: input.marketingOptIn ?? false,
        source: input.source ?? "contact",
      },
      select: { id: true, name: true, email: true, createdAt: true },
    });

    return NextResponse.json(lead, { status: 201 });
  } catch (err: unknown) {
    const message = (() => {
      if (
        typeof err === "object" &&
        err !== null &&
        "issues" in err &&
        Array.isArray((err as { issues: Array<{ message?: string }> }).issues)
      ) {
        const first = (err as { issues: Array<{ message?: string }> }).issues[0];
        return first?.message || "Invalid input";
      }
      return err instanceof Error ? err.message : "Invalid input";
    })();
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function GET(req: NextRequest) {
  const auth = req.headers.get("authorization");
  const token = process.env.ADMIN_TOKEN;
  if (!token || auth !== `Bearer ${token}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      createdAt: true,
      name: true,
      email: true,
      country: true,
      tripStart: true,
      tripEnd: true,
      partySize: true,
      budget: true,
      status: true,
      source: true,
    },
  });
  return NextResponse.json({ leads });
}
