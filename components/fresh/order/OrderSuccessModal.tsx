"use client";

import { CheckCircle2, MessageSquare, ExternalLink, X } from "lucide-react";
import Button from "@/components/ui/Button";

interface OrderSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  whatsappUrl: string | null;
  customerName: string;
}

export default function OrderSuccessModal({
  isOpen,
  onClose,
  whatsappUrl,
  customerName,
}: OrderSuccessModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/60 backdrop-blur-sm animate-fade-in"
    >
      <div className="relative w-full max-w-lg rounded-3xl border border-border bg-white p-6 shadow-2xl sm:p-8">
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 rounded-full p-2 text-muted transition-colors hover:bg-mist hover:text-ink"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header Icon */}
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-forest/10 text-primary">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>

        {/* Content */}
        <div className="mt-5 text-center">
          <h3 id="modal-title" className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            WhatsApp Order Message Prepared
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Thank you, <span className="font-semibold text-ink">{customerName}</span>.
            Your microgreen order details have been formatted and opened in WhatsApp.
          </p>
        </div>

        {/* Important Process Notice */}
        <div className="mt-6 rounded-2xl bg-canvas/80 border border-border p-4 text-left">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Important Next Step:
          </p>
          <ol className="mt-2 space-y-2 text-xs leading-relaxed text-muted list-decimal list-inside">
            <li>
              <strong className="text-ink">Press &quot;Send&quot;</strong> in WhatsApp to transmit your order details to our team.
            </li>
            <li>
              Our team will review your order, verify current harvest availability, and confirm your delivery schedule.
            </li>
            <li>
              <span className="italic">Orders are officially confirmed only after our team verifies the delivery timeline with you.</span>
            </li>
          </ol>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-botanical"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>Re-open WhatsApp</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          <Button
            variant="outline"
            onClick={onClose}
            className="w-full justify-center sm:w-auto"
          >
            Done
          </Button>
        </div>
      </div>
    </div>
  );
}
