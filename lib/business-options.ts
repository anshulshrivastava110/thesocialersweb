// Choices for the business details step. Shared by the form and the API validation.

export const ACCOUNT_TYPES = [
  { value: "business", label: "Business owner" },
  { value: "creator", label: "Creator / personal brand" },
] as const

export const BUSINESS_TYPES = [
  "Retail / Shop",
  "Food & Restaurant",
  "Salon & Beauty",
  "Fitness & Wellness",
  "Education & Coaching",
  "E-commerce",
  "Professional Services",
  "Startup / Tech",
  "Content Creator / Influencer",
  "Other",
] as const

export const MARKETING_CHALLENGES = [
  "Getting more customers or leads",
  "Growing on social media",
  "Running ads (Facebook / Google)",
  "Building a recognisable brand",
  "No time to do marketing",
  "Limited marketing budget",
  "Not sure where to start",
  "Other",
] as const
