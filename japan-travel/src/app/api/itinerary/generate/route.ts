import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { Prisma as PrismaNS } from "@/generated/prisma";
import { getOpenAI } from "@/lib/openai";

type DayInput = {
  dayNumber?: number;
  date?: string;
  city?: string;
  summary?: string;
  activities?: unknown[];
  meals?: string;
  transport?: string;
  accommodation?: string;
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      title,
      startDate,
      endDate,
      numDays,
      partySize,
      budget,
      interests,
    } = body as {
      title: string;
      startDate?: string;
      endDate?: string;
      numDays: number;
      partySize?: number;
      budget?: "BUDGET" | "MID_RANGE" | "LUXURY";
      interests?: string;
    };

    const itinerary = await prisma.itinerary.create({
      data: {
        title,
        numDays,
        startDate: startDate ? new Date(startDate) : undefined,
        endDate: endDate ? new Date(endDate) : undefined,
        partySize,
        budget,
        preferences: { interests },
        aiModel: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      },
      select: { id: true },
    });

    let days: DayInput[] = [];

    try {
      const openai = getOpenAI();
      const system =
        "You are a professional Japan travel planner. Return JSON only: an array of days with city, summary, activities (array of strings), meals, transport, accommodation.";
      const user = `Create a ${numDays}-day Japan itinerary. Interests: ${
        interests || ""
      }. Consider budget: ${budget || ""}.`;

      const response = await openai.chat.completions.create({
        model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
        response_format: { type: "json_object" },
      });

      const content = response.choices[0]?.message?.content ?? "{}";
      const parsed = JSON.parse(content) as unknown;
      if (Array.isArray(parsed)) {
        days = parsed as DayInput[];
      } else if (
        typeof parsed === "object" &&
        parsed !== null &&
        "days" in parsed &&
        Array.isArray((parsed as { days: unknown }).days)
      ) {
        const withDays = parsed as { days: unknown[] };
        days = withDays.days as DayInput[];
      } else {
        days = [];
      }
    } catch {
      // Fallback: simple template
      days = Array.from({ length: numDays }).map((_, i) => ({
        dayNumber: i + 1,
        city: i % 2 === 0 ? "Tokyo" : "Kyoto",
        summary: "Sightseeing and local cuisine.",
        activities: ["Morning temple visit", "Lunch at local spot", "Evening stroll"],
        meals: "Breakfast included",
        transport: "JR Rail",
        accommodation: "3* business hotel",
      }));
    }

    // Persist days
    await prisma.$transaction(
      days.map((d: DayInput, idx: number) =>
        prisma.itineraryDay.create({
          data: {
            itineraryId: itinerary.id,
            dayNumber: d.dayNumber ?? idx + 1,
            date: d.date ? new Date(d.date) : undefined,
            city: d.city,
            summary: d.summary,
            activities: (Array.isArray(d.activities)
              ? (d.activities as PrismaNS.InputJsonValue)
              : ([] as unknown as PrismaNS.InputJsonValue)),
            meals: d.meals,
            transport: d.transport,
            accommodation: d.accommodation,
          },
        })
      )
    );

    const full = await prisma.itinerary.findUnique({
      where: { id: itinerary.id },
      include: { days: { orderBy: { dayNumber: "asc" } } },
    });

    return NextResponse.json(full, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to generate";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
