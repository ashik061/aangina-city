import { siteConfig } from "@/config/site";

export type BookingFormData = {
  name: string;
  phone: string;
  date?: string;
  message?: string;
};

/**
 * Builds the WhatsApp message body for a booking submission.
 * Kept in one place so a real backend can replace this later without
 * touching the form components.
 */
function buildMessage({ name, phone, date, message }: BookingFormData): string {
  const lines = [
    "Hello Aangina City Purbachal, I'd like to book a site visit.",
    `Name: ${name}`,
    `Phone: ${phone}`,
  ];
  if (date) lines.push(`Preferred date: ${date}`);
  if (message) lines.push(`Message: ${message}`);
  return lines.join("\n");
}

/**
 * Submits a booking request with no backend: opens a pre-filled WhatsApp
 * chat in a new tab, and returns a mailto: URL as a fallback the caller
 * can offer if the WhatsApp tab is blocked.
 */
export function submitBooking(data: BookingFormData): { mailtoUrl: string } {
  const message = buildMessage(data);
  const waUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");

  const mailtoUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    "Site Visit Request — Aangina City Purbachal"
  )}&body=${encodeURIComponent(message)}`;

  return { mailtoUrl };
}

/**
 * Low-friction CTA used across the site ("Request Master Plan"): opens
 * WhatsApp directly with a generic prefilled message — no form required.
 */
export function requestMasterPlanOnWhatsApp() {
  const message =
    "Hello Aangina City Purbachal, I'd like to request the master plan and current plot availability.";
  const waUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");
}
