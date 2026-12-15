"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Send, CheckCircle2, AlertCircle, Info, ExternalLink, ChefHat } from "lucide-react";
import type { MicrogreenProduct, RestaurantEnquiryData } from "@/types/microgreens";
import { buildRestaurantEnquiryWhatsAppUrl, isWhatsAppConfigured } from "@/lib/whatsapp";

interface RestaurantEnquiryFormProps {
  products: MicrogreenProduct[];
}

const frequencyOptions = [
  "Weekly Supply",
  "Twice-Weekly Supply",
  "Bi-Weekly Supply",
  "On-Demand / Event Orders",
  "Sample Tasting Batch for Chefs",
];

const quantityEstimates = [
  "Sample / Trial batch (under 500g)",
  "500g – 1kg per week",
  "1kg – 3kg per week",
  "3kg – 5kg per week",
  "5kg+ per week",
  "Custom / To be discussed",
];

export default function RestaurantEnquiryForm({ products }: RestaurantEnquiryFormProps) {
  const searchParams = useSearchParams();
  const initialProductSlug = searchParams.get("product");

  // Form State
  const [businessName, setBusinessName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [contactRole, setContactRole] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [email, setEmail] = useState("");
  const [restaurantLocation, setRestaurantLocation] = useState("");

  const [selectedProducts, setSelectedProducts] = useState<string[]>(() => {
    if (initialProductSlug) {
      const match = products.find((p) => p.slug === initialProductSlug);
      return match ? [match.name] : [];
    }
    return [];
  });

  const [customVarieties, setCustomVarieties] = useState("");
  const [estimatedQuantity, setEstimatedQuantity] = useState(quantityEstimates[0]);
  const [supplyFrequency, setSupplyFrequency] = useState(frequencyOptions[0]);
  const [additionalRequirements, setAdditionalRequirements] = useState("");

  // UI & Validation State
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [configNotice, setConfigNotice] = useState<string | null>(null);

  const toggleProduct = (productName: string) => {
    setSelectedProducts((prev) =>
      prev.includes(productName)
        ? prev.filter((p) => p !== productName)
        : [...prev, productName]
    );
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};

    if (!businessName.trim()) {
      errs.businessName = "Please enter your restaurant or business name.";
    }
    if (!contactPerson.trim()) {
      errs.contactPerson = "Please enter the contact person's name.";
    }
    if (!contactNumber.trim()) {
      errs.contactNumber = "Please enter a direct phone number.";
    } else if (contactNumber.trim().length < 7) {
      errs.contactNumber = "Please enter a valid phone number.";
    }
    if (!email.trim()) {
      errs.email = "Please enter a business email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = "Please enter a valid email format.";
    }
    if (!restaurantLocation.trim()) {
      errs.restaurantLocation = "Please specify your restaurant city or district.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    const enquiryData: RestaurantEnquiryData = {
      businessName: businessName.trim(),
      contactPerson: contactPerson.trim(),
      contactRole: contactRole.trim() || undefined,
      contactNumber: contactNumber.trim(),
      email: email.trim(),
      restaurantLocation: restaurantLocation.trim(),
      interestedProducts: selectedProducts,
      customVarieties: customVarieties.trim() || undefined,
      estimatedQuantity,
      supplyFrequency,
      additionalRequirements: additionalRequirements.trim() || undefined,
    };

    if (!isWhatsAppConfigured()) {
      setConfigNotice(
        "Commercial direct WhatsApp channel is currently being set up. Please contact us through our official email or check back shortly."
      );
      return;
    }

    const url = buildRestaurantEnquiryWhatsAppUrl(enquiryData);
    setWhatsappUrl(url);
    setIsSubmitted(true);

    if (url) {
      window.open(url, "_blank");
    }
  };

  return (
    <>
      {isSubmitted ? (
        <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-white p-8 text-center shadow-lg sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-forest/10 text-primary">
            <CheckCircle2 className="h-10 w-10" aria-hidden="true" />
          </div>

          <h2 className="mt-6 font-serif text-3xl font-medium text-ink">
            Restaurant Enquiry Message Formatted
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Thank you, <span className="font-semibold text-ink">{contactPerson}</span> from{" "}
            <span className="font-semibold text-ink">{businessName}</span>. Your culinary
            enquiry details have been prepared and opened in WhatsApp.
          </p>

          <div className="mt-6 rounded-2xl border border-border bg-canvas/60 p-5 text-left text-xs leading-relaxed text-muted">
            <p className="font-semibold uppercase tracking-wider text-primary mb-1">
              What happens next:
            </p>
            <p>
              Please press <strong className="text-ink">Send</strong> in WhatsApp to initiate your
              conversation with our supply coordinator. We will discuss sampling arrangements,
              flavour pairing consultations, and recurring harvest logistics.
            </p>
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-botanical"
              >
                <span>Re-open WhatsApp</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={() => setIsSubmitted(false)}
              className="text-sm font-medium text-muted hover:text-primary transition-colors"
            >
              Modify Enquiry Details
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="mx-auto max-w-4xl space-y-10 rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-10 lg:p-12">
            {/* Section 1: Business Details */}
            <div>
              <div className="mb-6 flex items-center gap-3 border-b border-border pb-4">
                <ChefHat className="h-6 w-6 text-primary" aria-hidden="true" />
                <div>
                  <h2 className="font-serif text-2xl font-medium text-ink">
                    1. Establishment &amp; Contact Details
                  </h2>
                  <p className="mt-0.5 text-xs text-muted">
                    Tell us about your culinary operation
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Business Name */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="businessName"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Restaurant / Business Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="businessName"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Botanica Bistro, Artisan Dining Group"
                    className={`mt-1.5 w-full rounded-xl border bg-canvas/30 px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary ${
                      errors.businessName ? "border-red-400" : "border-border"
                    }`}
                  />
                  {errors.businessName && (
                    <p className="mt-1 text-xs text-red-600">{errors.businessName}</p>
                  )}
                </div>

                {/* Contact Person */}
                <div>
                  <label
                    htmlFor="contactPerson"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Contact Person Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="contactPerson"
                    type="text"
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    placeholder="e.g. Chef Kasun Fernando"
                    className={`mt-1.5 w-full rounded-xl border bg-canvas/30 px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary ${
                      errors.contactPerson ? "border-red-400" : "border-border"
                    }`}
                  />
                  {errors.contactPerson && (
                    <p className="mt-1 text-xs text-red-600">{errors.contactPerson}</p>
                  )}
                </div>

                {/* Role */}
                <div>
                  <label
                    htmlFor="contactRole"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Role / Position (Optional)
                  </label>
                  <input
                    id="contactRole"
                    type="text"
                    value={contactRole}
                    onChange={(e) => setContactRole(e.target.value)}
                    placeholder="e.g. Head Chef, F&amp;B Manager, Owner"
                    className="mt-1.5 w-full rounded-xl border border-border bg-canvas/30 px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Contact Phone */}
                <div>
                  <label
                    htmlFor="contactNumber"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Phone / WhatsApp <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="contactNumber"
                    type="tel"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    placeholder="e.g. 077 987 6543"
                    className={`mt-1.5 w-full rounded-xl border bg-canvas/30 px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary ${
                      errors.contactNumber ? "border-red-400" : "border-border"
                    }`}
                  />
                  {errors.contactNumber && (
                    <p className="mt-1 text-xs text-red-600">{errors.contactNumber}</p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Business Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. chef@restaurant.com"
                    className={`mt-1.5 w-full rounded-xl border bg-canvas/30 px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary ${
                      errors.email ? "border-red-400" : "border-border"
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                  )}
                </div>

                {/* Location */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="restaurantLocation"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Kitchen / Restaurant Location <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="restaurantLocation"
                    type="text"
                    value={restaurantLocation}
                    onChange={(e) => setRestaurantLocation(e.target.value)}
                    placeholder="e.g. Colombo 03, Mount Lavinia, Negombo"
                    className={`mt-1.5 w-full rounded-xl border bg-canvas/30 px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary ${
                      errors.restaurantLocation ? "border-red-400" : "border-border"
                    }`}
                  />
                  {errors.restaurantLocation && (
                    <p className="mt-1 text-xs text-red-600">{errors.restaurantLocation}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Section 2: Culinary Interest & Quantities */}
            <div>
              <div className="mb-6 border-b border-border pb-4">
                <h2 className="font-serif text-2xl font-medium text-ink">
                  2. Microgreen Varieties of Interest
                </h2>
                <p className="mt-0.5 text-xs text-muted">
                  Select varieties you would like to test or serve on your menu
                </p>
              </div>

              {/* Varieties Checkboxes */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {products.map((p) => {
                  const isChecked = selectedProducts.includes(p.name);
                  return (
                    <label
                      key={p.id}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-all ${
                        isChecked
                          ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                          : "border-border bg-canvas/20 hover:bg-canvas/50"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleProduct(p.name)}
                        className="mt-0.5 h-4 w-4 rounded border-border text-primary focus:ring-primary"
                      />
                      <div>
                        <p className="text-sm font-medium text-ink">{p.name}</p>
                        <p className="text-xs text-muted">
                          {p.taste ?? p.description}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>

              {/* Custom varieties input */}
              <div className="mt-4">
                <label
                  htmlFor="customVarieties"
                  className="block text-xs font-semibold uppercase tracking-wider text-ink"
                >
                  Custom Variety Requests (Optional)
                </label>
                <input
                  id="customVarieties"
                  type="text"
                  value={customVarieties}
                  onChange={(e) => setCustomVarieties(e.target.value)}
                  placeholder="e.g. Radish, Broccoli, Basil microgreens, Coriander"
                  className="mt-1.5 w-full rounded-xl border border-border bg-canvas/30 px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            {/* Section 3: Volume & Supply Frequency */}
            <div>
              <div className="mb-6 border-b border-border pb-4">
                <h2 className="font-serif text-2xl font-medium text-ink">
                  3. Estimated Volume &amp; Supply Cadence
                </h2>
                <p className="mt-0.5 text-xs text-muted">
                  Help us understand your weekly kitchen requirements
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Quantity Requirement */}
                <div>
                  <label
                    htmlFor="estimatedQuantity"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Estimated Volume
                  </label>
                  <select
                    id="estimatedQuantity"
                    value={estimatedQuantity}
                    onChange={(e) => setEstimatedQuantity(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-border bg-canvas/30 px-4 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {quantityEstimates.map((q) => (
                      <option key={q} value={q}>
                        {q}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Supply Frequency */}
                <div>
                  <label
                    htmlFor="supplyFrequency"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Preferred Supply Frequency
                  </label>
                  <select
                    id="supplyFrequency"
                    value={supplyFrequency}
                    onChange={(e) => setSupplyFrequency(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-border bg-canvas/30 px-4 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {frequencyOptions.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Additional Culinary Notes */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="additionalRequirements"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Additional Culinary Requirements / Dish Context (Optional)
                  </label>
                  <textarea
                    id="additionalRequirements"
                    rows={3}
                    value={additionalRequirements}
                    onChange={(e) => setAdditionalRequirements(e.target.value)}
                    placeholder="e.g. Specific stem length preferences, harvest on live trays vs harvested & packed, delivery timing before service prep..."
                    className="mt-1.5 w-full rounded-xl border border-border bg-canvas/30 px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* Unconfigured Notice */}
            {configNotice && (
              <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-900">
                <div className="flex items-start gap-2.5">
                  <Info className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="block font-semibold">Notice:</strong>
                    <p className="mt-0.5">{configNotice}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold tracking-wide text-white transition-all hover:bg-botanical hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Submit Restaurant Enquiry</span>
              </button>
              <p className="mt-2 text-center text-xs text-muted">
                Our cultivation team coordinates directly with chefs to ensure peak freshness and culinary specifications.
              </p>
            </div>
          </div>
        </form>
      )}
    </>
  );
}
