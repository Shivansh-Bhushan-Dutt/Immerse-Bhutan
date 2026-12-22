import { z } from "zod";

const email = z.string().trim().max(254).email().transform((value) => value.toLowerCase());
const consent = z.literal(true, { error: "Please confirm your consent." });
const website = z.string().max(0, "Unable to accept this submission.").optional();

export const newsletterSchema = z.object({ email, consent, website });
export const enquirySchema = z.object({
  name: z.string().trim().min(1).max(120),
  email,
  phone: z.string().trim().min(5).max(40).regex(/^[+\d\s().-]+$/, "Please enter a valid phone number."),
  country: z.string().trim().min(1).max(100).optional(),
  message: z.string().trim().min(10).max(5000),
  type: z.enum(["general", "journey", "trade"]),
  consent,
  newsletter: z.boolean().optional(),
  website,
  preferredDate: z.iso.date().optional(),
  travellers: z.number().int().min(1).max(100).optional(),
  journey: z.string().trim().max(200).optional(),
}).superRefine((value, context) => {
  if (value.type !== "general" && !value.country) {
    context.addIssue({ code: "custom", path: ["country"], message: "Please enter your country of residence." });
  }
  if (value.type === "journey") {
    if (!value.preferredDate) context.addIssue({ code: "custom", path: ["preferredDate"], message: "Please choose your preferred date." });
    if (!value.travellers) context.addIssue({ code: "custom", path: ["travellers"], message: "Please enter the number of travellers." });
  }
});
