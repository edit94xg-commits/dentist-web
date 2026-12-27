export const CLINIC_TYPES = [
  "premium-dental",
  "family-dental",
  "minimalist-dental",
  "advanced-dental",
  "emergency-dental",
] as const;

export type ClinicType = (typeof CLINIC_TYPES)[number];

export const CLINIC_NAMES: Record<ClinicType, string> = {
  "premium-dental": "Aurelian Dental Studio",
  "family-dental": "Little Harbour Family Dental",
  "minimalist-dental": "Atelier Dental",
  "advanced-dental": "Northfield Dental Institute",
  "emergency-dental": "RapidCare Dental",
};

export const TIME_SLOTS = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"];
