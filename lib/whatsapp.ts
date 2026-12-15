/**
 * VERDANTINO FRESH — WhatsApp Integration Utility
 *
 * Facilitates direct ordering and commercial enquiries via WhatsApp.
 * Adheres strictly to the rule: NEVER invent a phone number.
 * If NEXT_PUBLIC_WHATSAPP_NUMBER is not set, returns null/empty so the UI
 * can display a clear setup notification.
 */

import type { HouseholdOrderData, RestaurantEnquiryData } from "@/types/microgreens";

/**
 * Retrieves the configured WhatsApp number.
 * Trims non-digits for international WhatsApp URL compatibility (e.g. +94771234567 -> 94771234567).
 */
export function getWhatsAppNumber(): string | null {
  const rawNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  if (!rawNumber || rawNumber.trim() === "") {
    return null;
  }
  // Strip spaces, dashes, parentheses and leading plus sign for the wa.me url
  const cleaned = rawNumber.replace(/[\s\-\(\)\+]/g, "").trim();
  return cleaned.length > 0 ? cleaned : null;
}

/**
 * Checks if WhatsApp ordering is currently configured.
 */
export function isWhatsAppConfigured(): boolean {
  return getWhatsAppNumber() !== null;
}

/**
 * Formats a WhatsApp message and returns the full wa.me link for a household order.
 * Returns null if the WhatsApp number is not configured.
 */
export function buildHouseholdOrderWhatsAppUrl(order: HouseholdOrderData): string | null {
  const number = getWhatsAppNumber();
  if (!number) {
    return null;
  }

  const itemsList = order.items
    .map(
      (item, idx) =>
        `${idx + 1}. *${item.productName}* — ${item.quantity} × ${item.packageSize}g pack`
    )
    .join("\n");

  const message = [
    "🌱 *VERDANTINO FRESH — Household Order Enquiry*",
    "",
    "Hello VERDANTINO Team, I would like to place an order for fresh microgreens:",
    "",
    "📋 *Order Details:*",
    itemsList,
    "",
    "👤 *Customer Information:*",
    `• *Name:* ${order.customerName}`,
    `• *Contact Number:* ${order.contactNumber}`,
    `• *Delivery Area / City:* ${order.deliveryArea}`,
    `• *Delivery Address:* ${order.deliveryAddress}`,
    order.additionalInstructions?.trim()
      ? `• *Notes / Instructions:* ${order.additionalInstructions.trim()}`
      : null,
    "",
    "Please let me know availability and delivery schedule. Thank you!",
  ]
    .filter((line) => line !== null)
    .join("\n");

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/**
 * Formats a WhatsApp message and returns the full wa.me link for a restaurant enquiry.
 * Returns null if the WhatsApp number is not configured.
 */
export function buildRestaurantEnquiryWhatsAppUrl(enquiry: RestaurantEnquiryData): string | null {
  const number = getWhatsAppNumber();
  if (!number) {
    return null;
  }

  const varieties =
    enquiry.interestedProducts.length > 0
      ? enquiry.interestedProducts.map((p) => `• ${p}`).join("\n")
      : "• General / All available varieties";

  const message = [
    "👨‍🍳 *VERDANTINO FRESH — Commercial & Restaurant Enquiry*",
    "",
    "Hello VERDANTINO Team, I would like to enquire about supplying microgreens for our kitchen:",
    "",
    "🏢 *Establishment Details:*",
    `• *Restaurant / Business:* ${enquiry.businessName}`,
    `• *Contact Person:* ${enquiry.contactPerson}${enquiry.contactRole ? ` (${enquiry.contactRole})` : ""}`,
    `• *Phone:* ${enquiry.contactNumber}`,
    `• *Email:* ${enquiry.email}`,
    `• *Location:* ${enquiry.restaurantLocation}`,
    "",
    "🌿 *Microgreens of Interest:*",
    varieties,
    enquiry.customVarieties?.trim()
      ? `• *Custom varieties requested:* ${enquiry.customVarieties.trim()}`
      : null,
    "",
    "📦 *Supply Specifications:*",
    `• *Estimated Volume:* ${enquiry.estimatedQuantity}`,
    `• *Preferred Supply Frequency:* ${enquiry.supplyFrequency}`,
    enquiry.additionalRequirements?.trim()
      ? `• *Additional Notes:* ${enquiry.additionalRequirements.trim()}`
      : null,
    "",
    "We look forward to discussing microgreen supply possibilities and sample availability.",
  ]
    .filter((line) => line !== null)
    .join("\n");

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
