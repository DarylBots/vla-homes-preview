import {
  homeTypes,
  interestProperties,
  mortgageOptions,
  moveTimelines,
} from "@/data/homes";

export type InquiryInput = {
  name: string;
  email: string;
  phone: string;
  propertyInterest: string;
  homeType: string;
  moveTimeline: string;
  mortgageInterest: string;
  preferredArea: string;
  notes: string;
  website: string;
};

export type InquiryErrors = Partial<Record<keyof InquiryInput, string>>;

const propertyIds = new Set(interestProperties.map((item) => item.id));

function asString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function parseInquiry(body: unknown): { data?: InquiryInput; errors?: InquiryErrors } {
  if (!body || typeof body !== "object") {
    return { errors: { name: "Please complete the form." } };
  }

  const raw = body as Record<string, unknown>;
  const data: InquiryInput = {
    name: asString(raw.name),
    email: asString(raw.email).toLowerCase(),
    phone: asString(raw.phone),
    propertyInterest: asString(raw.propertyInterest) || "general",
    homeType: asString(raw.homeType),
    moveTimeline: asString(raw.moveTimeline),
    mortgageInterest: asString(raw.mortgageInterest),
    preferredArea: asString(raw.preferredArea),
    notes: asString(raw.notes),
    website: asString(raw.website),
  };

  const errors: InquiryErrors = {};

  if (data.website) {
    return { data, errors: {} };
  }
  if (data.name.length < 2 || data.name.length > 120) {
    errors.name = "Enter your full name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.email.length > 254) {
    errors.email = "Enter a valid email address.";
  }
  if (data.phone.length < 7 || data.phone.length > 40) {
    errors.phone = "Enter a phone number.";
  }
  if (!propertyIds.has(data.propertyInterest)) {
    errors.propertyInterest = "Choose a property of interest.";
  }
  if (!homeTypes.includes(data.homeType)) {
    errors.homeType = "Choose a home type.";
  }
  if (!moveTimelines.includes(data.moveTimeline)) {
    errors.moveTimeline = "Choose a move timeframe.";
  }
  if (!mortgageOptions.includes(data.mortgageInterest)) {
    errors.mortgageInterest = "Choose a mortgage option.";
  }
  if (data.preferredArea.length < 2 || data.preferredArea.length > 160) {
    errors.preferredArea = "Enter a preferred city, neighborhood, or county.";
  }
  if (data.notes.length > 1000) {
    errors.notes = "Keep notes under 1,000 characters.";
  }

  return Object.keys(errors).length > 0 ? { errors } : { data };
}
