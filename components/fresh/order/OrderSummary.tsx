import type { OrderItemSelection } from "@/types/microgreens";

interface OrderSummaryProps {
  items: OrderItemSelection[];
  customerName?: string;
  contactNumber?: string;
  deliveryArea?: string;
  deliveryAddress?: string;
}

export default function OrderSummary({
  items,
  customerName,
  contactNumber,
  deliveryArea,
  deliveryAddress,
}: OrderSummaryProps) {
  const activeItems = items.filter((i) => i.quantity > 0);
  const totalPacks = activeItems.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <div className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-7">
      <h3 className="font-serif text-2xl font-medium text-ink">
        Order Summary
      </h3>
      <p className="mt-1 text-xs text-muted">
        Review your selected varieties before proceeding to WhatsApp
      </p>

      {/* Selected Items List */}
      <div className="mt-6 divide-y divide-border/60">
        {activeItems.length === 0 ? (
          <p className="py-6 text-center text-sm italic text-muted">
            No microgreens selected yet. Please choose at least 1 variety above.
          </p>
        ) : (
          activeItems.map((item) => (
            <div
              key={item.productId}
              className="flex items-center justify-between py-3.5 text-sm"
            >
              <div>
                <p className="font-medium text-ink">{item.productName}</p>
                <p className="text-xs text-muted">{item.packageSize}g package</p>
              </div>
              <div className="font-semibold text-primary">
                {item.quantity} {item.quantity === 1 ? "pack" : "packs"}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Total Count */}
      {activeItems.length > 0 && (
        <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-sm font-semibold text-ink">
          <span>Total Selected:</span>
          <span>
            {totalPacks} {totalPacks === 1 ? "Pack" : "Packs"}
          </span>
        </div>
      )}

      {/* Customer Info Preview */}
      {(customerName || contactNumber || deliveryArea || deliveryAddress) && (
        <div className="mt-6 rounded-xl bg-mist p-4 text-xs">
          <p className="font-semibold uppercase tracking-wider text-primary">
            Delivery Destination:
          </p>
          {customerName && (
            <p className="mt-1 text-ink">
              <span className="text-muted">Recipient:</span> {customerName}
            </p>
          )}
          {contactNumber && (
            <p className="mt-0.5 text-ink">
              <span className="text-muted">Contact:</span> {contactNumber}
            </p>
          )}
          {deliveryArea && (
            <p className="mt-0.5 text-ink">
              <span className="text-muted">Area:</span> {deliveryArea}
            </p>
          )}
          {deliveryAddress && (
            <p className="mt-0.5 text-ink line-clamp-2">
              <span className="text-muted">Address:</span> {deliveryAddress}
            </p>
          )}
        </div>
      )}

      {/* Important Disclaimer */}
      <div className="mt-6 border-t border-border/60 pt-4 text-[11px] leading-relaxed text-muted">
        <p className="font-medium text-ink mb-1">
          How our ordering works:
        </p>
        <p>
          Submitting opens WhatsApp with your pre-filled order enquiry. An order
          is officially confirmed once our team verifies fresh availability and
          agrees on your preferred delivery schedule.
        </p>
      </div>
    </div>
  );
}
