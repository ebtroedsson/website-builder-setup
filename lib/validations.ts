import { z } from "zod";

export const INDUSTRIES = [
  "Freight & Trucking",
  "Staffing Agencies",
  "Construction",
  "Government Contractors",
  "Manufacturing",
  "Healthcare",
  "IT Services",
  "Agriculture",
  "Other",
] as const;

export const YEARS_IN_BUSINESS = ["<1", "1-2", "2-5", "5+"] as const;

export const PAYMENT_TERMS = ["Net 15", "Net 30", "Net 45", "Net 60", "Net 90"] as const;

export const DOCUMENT_CATEGORIES = [
  "accounts_receivable_aging",
  "sample_invoice",
  "certificate_of_incorporation",
  "voided_check",
  "bank_statement",
  "other",
] as const;

const phoneRegex = /^[0-9()+\-.\s]{7,20}$/;

export const applicationSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(80),
  lastName: z.string().trim().min(1, "Last name is required").max(80),
  businessName: z.string().trim().min(1, "Business name is required").max(160),
  email: z.string().trim().email("Enter a valid email").max(160),
  phone: z.string().trim().regex(phoneRegex, "Enter a valid phone number"),
  industry: z.enum(INDUSTRIES),
  yearsInBusiness: z.enum(YEARS_IN_BUSINESS),
  amountToFactor: z.coerce.number().min(1000, "Minimum $1,000").max(10_000_000),
  monthlyVolume: z.coerce.number().min(0).max(50_000_000).optional().nullable(),
  paymentTerms: z.enum(PAYMENT_TERMS),
  notes: z.string().trim().max(2000).optional().nullable(),
});

export type ApplicationInput = z.infer<typeof applicationSchema>;

export const registerSchema = z.object({
  fullName: z.string().trim().min(1, "Name is required").max(160),
  businessName: z.string().trim().max(160).optional().nullable(),
  phone: z.string().trim().regex(phoneRegex, "Enter a valid phone number").optional().nullable(),
  email: z.string().trim().email("Enter a valid email").max(160),
  password: z
    .string()
    .min(10, "Password must be at least 10 characters")
    .max(200)
    .regex(/[A-Z]/, "Include at least one uppercase letter")
    .regex(/[a-z]/, "Include at least one lowercase letter")
    .regex(/[0-9]/, "Include at least one number"),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});
