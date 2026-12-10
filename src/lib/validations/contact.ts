import { z } from "zod";
import { INTERESTED_SERVICE_OPTIONS } from "@/data/ultroniq-data";

const phoneRegex = /^[+]?[\d\s().-]{7,20}$/;

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be 100 characters or fewer."),
  companyName: z
    .string()
    .trim()
    .min(2, "Please enter your organization or company name.")
    .max(120, "Company name must be 120 characters or fewer."),
  businessEmail: z
    .string()
    .trim()
    .email("Please enter a valid business email address.")
    .max(160, "Email address must be 160 characters or fewer."),
  phoneNumber: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(20, "Phone number must be 20 characters or fewer.")
    .regex(
      phoneRegex,
      "Please enter a valid phone number (digits, +, spaces, hyphens, or parentheses)."
    ),
  interestedService: z
    .string()
    .trim()
    .min(1, "Please select an area of interest.")
    .refine(
      (val) =>
        (INTERESTED_SERVICE_OPTIONS as readonly string[]).includes(val) ||
        val.length >= 2,
      "Please select a valid service or solution."
    ),
  message: z
    .string()
    .trim()
    .min(15, "Please describe your requirements in at least 15 characters.")
    .max(2500, "Message must be 2,500 characters or fewer."),
  // Honeypot anti-spam field (must stay empty)
  website: z.string().max(0, "Invalid submission.").optional(),
  // Client render timestamp for basic bot-timing check
  formStartedAt: z.number().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
