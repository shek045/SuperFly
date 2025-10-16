import { z } from "zod";

export const budgetEnum = z.enum(["BUDGET", "MID_RANGE", "LUXURY"]);

export const leadInputSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  country: z.string().optional(),
  tripStart: z.string().optional(),
  tripEnd: z.string().optional(),
  partySize: z.coerce.number().int().positive().optional(),
  budget: budgetEnum.optional(),
  interests: z.union([z.string(), z.array(z.string()), z.any()]).optional(),
  notes: z.string().optional(),
  marketingOptIn: z
    .union([z.boolean(), z.string()])
    .transform((v) => (typeof v === "string" ? v === "on" || v === "true" : !!v))
    .optional(),
  source: z.string().optional(),
});

export type LeadInput = z.infer<typeof leadInputSchema>;

export function parseLeadFormData(formData: FormData): LeadInput {
  const obj: Record<string, unknown> = {};
  for (const [key, value] of formData.entries()) {
    obj[key] = value as unknown;
  }

  // Normalize interests: comma-delimited string -> array
  if (typeof obj.interests === "string" && obj.interests.trim().length > 0) {
    obj.interests = obj.interests
      .split(",")
      .map((s: string) => s.trim())
      .filter((s: string) => s.length > 0);
  }

  // Budget normalization
  if (typeof obj.budget === "string" && obj.budget.length === 0) {
    delete obj.budget;
  }

  // Validate and return
  return leadInputSchema.parse(obj);
}
