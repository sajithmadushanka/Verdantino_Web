"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { Plus, Minus, Send, AlertCircle, Info } from "lucide-react";
import type { MicrogreenProduct, OrderItemSelection, HouseholdOrderData } from "@/types/microgreens";
import OrderSummary from "@/components/fresh/order/OrderSummary";
import OrderSuccessModal from "@/components/fresh/order/OrderSuccessModal";
import { buildHouseholdOrderWhatsAppUrl, isWhatsAppConfigured } from "@/lib/whatsapp";

interface HouseholdOrderFormProps {
  products: MicrogreenProduct[];
}

export default function HouseholdOrderForm({ products }: HouseholdOrderFormProps) {
  const searchParams = useSearchParams();
  const initialProductSlug = searchParams.get("product");
  const initialQuantity = parseInt(searchParams.get("quantity") || "1", 10);
  const initialSize = parseInt(searchParams.get("size") || "100", 10);

  // Initialize selected items state for all products
  const [items, setItems] = useState<OrderItemSelection[]>(() => {
    return products.map((p) => {
      const isInitialMatch = p.slug === initialProductSlug;
      return {
        productId: p.id,
        productName: p.name,
        quantity: isInitialMatch ? Math.max(1, initialQuantity) : 0,
        packageSize: isInitialMatch ? initialSize : (p.packageSizes?.[0] ?? 100),
      };
    });
  });

  // Customer Details Form State
  const [customerName, setCustomerName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [deliveryArea, setDeliveryArea] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [additionalInstructions, setAdditionalInstructions] = useState("");

  // Validation & Modal State
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [configNotice, setConfigNotice] = useState<string | null>(null);

  // Update selection if searchParams change
  useEffect(() => {
    if (initialProductSlug) {
      setItems((prev) =>
        prev.map((item) =>
          item.productId === initialProductSlug
            ? {
                ...item,
                quantity: Math.max(1, initialQuantity),
                packageSize: initialSize,
              }
            : item
        )
      );
    }
  }, [initialProductSlug, initialQuantity, initialSize]);

  const updateQuantity = (productId: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.productId === productId) {
          const newQty = Math.max(0, Math.min(item.quantity + delta, 30));
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
    if (errors.items) {
      setErrors((prev) => ({ ...prev, items: "" }));
    }
  };

  const updatePackageSize = (productId: string, size: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, packageSize: size } : item
      )
    );
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    const totalSelected = items.reduce((acc, i) => acc + i.quantity, 0);

    if (totalSelected === 0) {
      errs.items = "Please select at least 1 pack of microgreens.";
    }
    if (!customerName.trim()) {
      errs.customerName = "Please enter your name.";
    }
    if (!contactNumber.trim()) {
      errs.contactNumber = "Please enter your contact phone / WhatsApp number.";
    } else if (contactNumber.trim().length < 7) {
      errs.contactNumber = "Please enter a valid phone number.";
    }
    if (!deliveryArea.trim()) {
      errs.deliveryArea = "Please specify your delivery area / district.";
    }
    if (!deliveryAddress.trim()) {
      errs.deliveryAddress = "Please enter your delivery address.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    const orderData: HouseholdOrderData = {
      customerName: customerName.trim(),
      contactNumber: contactNumber.trim(),
      deliveryArea: deliveryArea.trim(),
      deliveryAddress: deliveryAddress.trim(),
      additionalInstructions: additionalInstructions.trim() || undefined,
      items: items.filter((i) => i.quantity > 0),
    };

    if (!isWhatsAppConfigured()) {
      setConfigNotice(
        "Direct WhatsApp ordering is currently undergoing final business configuration. Please contact us directly through our official channels or check back shortly."
      );
      return;
    }

    const url = buildHouseholdOrderWhatsAppUrl(orderData);
    setPreparedUrl(url);
    setIsModalOpen(true);

    if (url) {
      window.open(url, "_blank");
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} noValidate>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Main Form Column */}
          <div className="space-y-10 lg:col-span-7">
            {/* Step 1: Microgreen Product Selection */}
            <div>
              <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
                <div>
                  <h2 className="font-serif text-2xl font-medium text-ink">
                    1. Select Your Microgreens
                  </h2>
                  <p className="mt-1 text-xs text-muted">
                    Choose varieties and pack quantities for your household
                  </p>
                </div>
              </div>

              {errors.items && (
                <div className="mb-6 flex items-center gap-2 rounded-xl bg-red-50 p-3.5 text-xs font-medium text-red-700 border border-red-200">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errors.items}</span>
                </div>
              )}

              <div className="space-y-4">
                {products.map((product) => {
                  const currentSelection = items.find(
                    (i) => i.productId === product.id
                  );
                  const qty = currentSelection?.quantity ?? 0;
                  const isSelected = qty > 0;

                  return (
                    <div
                      key={product.id}
                      className={`flex flex-col gap-4 rounded-2xl border p-4 transition-all sm:flex-row sm:items-center sm:justify-between sm:p-5 ${
                        isSelected
                          ? "border-primary bg-white shadow-sm ring-1 ring-primary/20"
                          : "border-border bg-white/70 hover:bg-white hover:border-border"
                      }`}
                    >
                      {/* Product Visual & Details */}
                      <div className="flex items-center gap-4">
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-mist border border-border">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="font-serif text-lg font-medium text-ink">
                            {product.name}
                          </h3>
                          <p className="text-xs text-muted line-clamp-1">
                            {product.taste ?? product.description}
                          </p>

                          {/* Package size toggle */}
                          <div className="mt-2 flex items-center gap-1.5">
                            <span className="text-[10px] uppercase tracking-wider text-muted font-medium">
                              Size:
                            </span>
                            {product.packageSizes?.map((size) => (
                              <button
                                key={size}
                                type="button"
                                onClick={() =>
                                  updatePackageSize(product.id, size)
                                }
                                className={`rounded px-2 py-0.5 text-[10px] font-semibold transition-colors ${
                                  currentSelection?.packageSize === size
                                    ? "bg-forest text-white"
                                    : "bg-canvas text-ink hover:bg-mist"
                                }`}
                              >
                                {size}g
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-end sm:justify-center">
                        <div className="flex items-center rounded-xl border border-border bg-mist">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, -1)}
                            disabled={qty === 0}
                            className="flex h-9 w-9 items-center justify-center text-ink transition-colors hover:bg-canvas disabled:opacity-30"
                            aria-label={`Decrease ${product.name} quantity`}
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-10 text-center text-xs font-semibold text-ink">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, 1)}
                            className="flex h-9 w-9 items-center justify-center text-ink transition-colors hover:bg-canvas"
                            aria-label={`Increase ${product.name} quantity`}
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Customer Details */}
            <div>
              <div className="mb-6 border-b border-border pb-4">
                <h2 className="font-serif text-2xl font-medium text-ink">
                  2. Contact &amp; Delivery Details
                </h2>
                <p className="mt-1 text-xs text-muted">
                  Where should we deliver your freshly harvested microgreens?
                </p>
              </div>

              <div className="space-y-5">
                {/* Customer Name */}
                <div>
                  <label
                    htmlFor="customerName"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="customerName"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Maya Silva"
                    className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary ${
                      errors.customerName ? "border-red-400" : "border-border"
                    }`}
                  />
                  {errors.customerName && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.customerName}
                    </p>
                  )}
                </div>

                {/* Contact Phone / WhatsApp */}
                <div>
                  <label
                    htmlFor="contactNumber"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Contact Phone / WhatsApp <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="contactNumber"
                    type="tel"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    placeholder="e.g. 077 123 4567"
                    className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary ${
                      errors.contactNumber ? "border-red-400" : "border-border"
                    }`}
                  />
                  {errors.contactNumber && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.contactNumber}
                    </p>
                  )}
                </div>

                {/* Delivery Area */}
                <div>
                  <label
                    htmlFor="deliveryArea"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Delivery Area / City <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="deliveryArea"
                    type="text"
                    value={deliveryArea}
                    onChange={(e) => setDeliveryArea(e.target.value)}
                    placeholder="e.g. Colombo 07, Battaramulla, Rajagiriya"
                    className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary ${
                      errors.deliveryArea ? "border-red-400" : "border-border"
                    }`}
                  />
                  {errors.deliveryArea && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.deliveryArea}
                    </p>
                  )}
                </div>

                {/* Delivery Address */}
                <div>
                  <label
                    htmlFor="deliveryAddress"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Full Delivery Address <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="deliveryAddress"
                    rows={3}
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="House/apartment number, street name, and any landmarks"
                    className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary ${
                      errors.deliveryAddress ? "border-red-400" : "border-border"
                    }`}
                  />
                  {errors.deliveryAddress && (
                    <p className="mt-1 text-xs text-red-600">
                      {errors.deliveryAddress}
                    </p>
                  )}
                </div>

                {/* Additional Instructions */}
                <div>
                  <label
                    htmlFor="additionalInstructions"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Special Instructions / Notes (Optional)
                  </label>
                  <input
                    id="additionalInstructions"
                    type="text"
                    value={additionalInstructions}
                    onChange={(e) => setAdditionalInstructions(e.target.value)}
                    placeholder="Preferred delivery day, gate instructions, etc."
                    className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* Unconfigured WhatsApp notice (if applicable) */}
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

            {/* Submit Action */}
            <div>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold tracking-wide text-white transition-all hover:bg-botanical hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Submit Order via WhatsApp</span>
              </button>
              <p className="mt-2 text-center text-[11px] text-muted">
                Zero spam. You will review and send the message directly through WhatsApp.
              </p>
            </div>
          </div>

          {/* Sticky Summary Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <OrderSummary
                items={items}
                customerName={customerName}
                contactNumber={contactNumber}
                deliveryArea={deliveryArea}
                deliveryAddress={deliveryAddress}
              />
            </div>
          </div>
        </div>
      </form>

      {/* Confirmation Modal */}
      <OrderSuccessModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        whatsappUrl={preparedUrl}
        customerName={customerName}
      />
    </>
  );
}
