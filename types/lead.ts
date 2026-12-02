import type { UtmData } from "@/lib/utm";

export type Industry =
  | "Trades"
  | "Health / Dental"
  | "Professional Services"
  | "Property / Real Estate"
  | "Transport / Logistics"
  | "Other";

export type Interest =
  | "Free systems audit"
  | "AI receptionist (7-day free trial)"
  | "Not sure yet";

export interface LeadFormData {
  interest?: Interest;
  fullName: string;
  businessName: string;
  phone: string;
  industry: Industry | "";
  email?: string;
}

export interface LeadSubmission extends LeadFormData {
  attribution: UtmData;
  submittedAt: string;
  // Honeypot field — should always arrive empty from real users.
  // See lib/validation.ts and app/api/lead/route.ts.
  website?: string;
}
