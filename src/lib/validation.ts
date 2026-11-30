import { z } from "zod";

/** Today's date (YYYY-MM-DD) in India time. */
export function todayIST(now: Date = new Date()): string {
  const ist = new Date(now.getTime() + 5.5 * 60 * 60000);
  return ist.toISOString().slice(0, 10);
}

/** Accepts +91 / 0 prefixes, spaces and dashes; returns the 10-digit number or null. */
export function normalizeIndianPhone(raw: string): string | null {
  const digits = raw.replace(/[\s-()]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export const enquirySchema = z.object({
  customer_name: z.string().trim().min(2, "Please enter your full name").max(100, "Name is too long"),
  email: z.string().trim().min(1, "Email is required").max(255).email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required")
    .refine((v) => normalizeIndianPhone(v) !== null, "Enter a valid 10-digit Indian mobile number"),
  venue_id: z.string().trim().min(1, "Please select a venue").max(100),
  event_type: z.string().trim().min(1, "Please choose an event type").max(60),
  event_date: z
    .string()
    .min(1, "Please choose an event date")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid date")
    .refine((d) => !Number.isNaN(Date.parse(d)) && new Date(d).toISOString().slice(0, 10) === d, "Enter a valid calendar date")
    .refine((d) => d >= todayIST(), "Event date cannot be in the past"),
  guest_count: z.coerce
    .number({ message: "Enter the expected guest count" })
    .int("Guest count must be a whole number")
    .positive("Guest count must be a positive number")
    .max(100000, "Guest count is too large"),
  additional_requirements: z.string().trim().max(2000, "Please keep this under 2000 characters").optional().default(""),
});
export type EnquiryInput = z.input<typeof enquirySchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().min(1, "Email is required").max(255).email("Enter a valid email address"),
  subject: z.string().trim().min(2, "Please add a subject").max(150),
  message: z.string().trim().min(10, "Message should be at least 10 characters").max(2000),
});
