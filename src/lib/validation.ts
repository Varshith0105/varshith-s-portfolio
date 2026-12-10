import { z } from "zod";

export const CONVERSATION_TYPES = [
  "Job opportunity",
  "Project collaboration",
  "Freelance work",
  "Technical discussion",
  "Other",
] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email address."),
  organisation: z.string().trim().max(120).optional().default(""),
  conversationType: z.enum(CONVERSATION_TYPES),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a brief subject (at least 3 characters).")
    .max(150, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details (at least 10 characters).")
    .max(3000, "Message is too long (max 3000 characters)."),
  _honey: z.string().optional().default(""),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
