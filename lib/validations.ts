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

// --- Qualification Wizard -------------------------------------------------

export const EMPLOYEE_BANDS = ["1-5", "6-20", "21-50", "51-200", "200+"] as const;
export const REVENUE_BANDS = ["Under $250K", "$250K-$1M", "$1M-$5M", "$5M-$20M", "Over $20M"] as const;
export const DSO_BANDS = ["Under 30 days", "30-45 days", "45-60 days", "60-90 days", "Over 90 days"] as const;
export const CREDIT_QUALITY = ["Excellent", "Good", "Fair", "Poor", "Not sure"] as const;
export const CONCENTRATION_BANDS = ["Under 20%", "20-40%", "40-60%", "Over 60%"] as const;
export const FUNDING_PURPOSES = [
  "Payroll",
  "Fuel & operating costs",
  "Inventory or materials",
  "Equipment",
  "Growth / new contracts",
  "Debt payoff",
  "Other",
] as const;
export const FUNDING_TIMELINES = ["Immediately (this week)", "Within 2 weeks", "Within a month", "Just researching"] as const;
export const FUNDING_FREQUENCY = ["One-time", "Weekly", "Bi-weekly", "Monthly", "As needed"] as const;
export const YES_NO = ["Yes", "No"] as const;
export const YES_NO_UNSURE = ["Yes", "No", "Not sure"] as const;
export const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD",
  "MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC",
  "SD","TN","TX","UT","VT","VA","WA","WV","WI","WY","DC",
] as const;

export const wizardSchema = z.object({
  // Business information
  companyName: z.string().trim().min(1, "Company name is required").max(160),
  industry: z.enum(INDUSTRIES),
  state: z.enum(US_STATES),
  yearsInBusiness: z.enum(YEARS_IN_BUSINESS),
  employees: z.enum(EMPLOYEE_BANDS),
  monthlyRevenue: z.enum(REVENUE_BANDS),
  accountsReceivable: z.coerce.number().min(0).max(100_000_000),
  monthlyInvoiceCount: z.coerce.number().min(0).max(100_000),
  averageInvoiceAmount: z.coerce.number().min(0).max(10_000_000),
  largestInvoice: z.coerce.number().min(0).max(50_000_000),
  paymentTerms: z.enum(PAYMENT_TERMS),
  averageDSO: z.enum(DSO_BANDS),
  governmentInvoices: z.enum(YES_NO),
  consumerInvoices: z.enum(YES_NO),

  // Customer information
  largestCustomerConcentration: z.enum(CONCENTRATION_BANDS),
  topCustomers: z.string().trim().max(600).optional().nullable(),
  creditQuality: z.enum(CREDIT_QUALITY),
  slowPayingCustomers: z.enum(YES_NO),
  badDebtHistory: z.enum(YES_NO),

  // Financing
  existingBankLoan: z.enum(YES_NO),
  existingLineOfCredit: z.enum(YES_NO),
  currentFactor: z.enum(YES_NO),
  equipmentFinancing: z.enum(YES_NO),

  // Funding needs
  amountRequested: z.coerce.number().min(1000, "Minimum $1,000").max(10_000_000),
  purpose: z.enum(FUNDING_PURPOSES),
  timeline: z.enum(FUNDING_TIMELINES),
  fundingFrequency: z.enum(FUNDING_FREQUENCY),

  // Contact
  fullName: z.string().trim().min(1, "Name is required").max(160),
  email: z.string().trim().email("Enter a valid email").max(160),
  phone: z.string().trim().regex(phoneRegex, "Enter a valid phone number"),
});

export type WizardInput = z.infer<typeof wizardSchema>;

// --- Contact form ----------------------------------------------------------

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(160),
  businessName: z.string().trim().min(1, "Business name is required").max(160),
  email: z.string().trim().email("Enter a valid email").max(160),
  phone: z.string().trim().regex(phoneRegex, "Enter a valid phone number"),
  industry: z.enum(INDUSTRIES),
  monthlyInvoices: z.string().trim().max(80).optional().nullable(),
  fundingNeeded: z.string().trim().max(80).optional().nullable(),
  message: z.string().trim().max(2000).optional().nullable(),
  consent: z.boolean().refine((v) => v === true, "You must agree to be contacted to submit this form"),
});

export type ContactInput = z.infer<typeof contactSchema>;
