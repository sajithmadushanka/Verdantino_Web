"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";

export interface SubscribeFormProps {
  buttonText?: string;
  helpText?: string;
  variant?: "dark" | "light";
  className?: string;
}

export default function SubscribeForm({
  buttonText = "Notify Me",
  helpText = "Be the first to discover what\u0027s growing.",
  variant = "dark",
  className = "",
}: SubscribeFormProps = {}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const isLight = variant === "light";
  const inputId = isLight ? "newsletter-email" : "email";
  const helpId = isLight ? "newsletter-help" : "subscribe-help";

  const inputClasses = isLight
    ? "w-full sm:flex-1 rounded-full border border-border bg-white px-6 py-4 sm:py-3.5 text-base sm:text-sm text-ink placeholder:text-muted/60 transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-sage/40 shadow-sm leading-normal"
    : "w-full sm:flex-1 rounded-full border border-white/25 bg-white/10 px-6 py-4 sm:py-3.5 text-base sm:text-sm text-white placeholder:text-white/60 backdrop-blur transition focus:border-white/60 focus:bg-white/15 focus:outline-none leading-normal";

  const buttonClasses = isLight
    ? "group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 sm:py-3.5 text-base sm:text-sm font-medium text-white transition duration-300 hover:bg-botanical disabled:opacity-70 shadow-sm shrink-0"
    : "group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-canvas px-8 py-4 sm:py-3.5 text-base sm:text-sm font-medium text-forest transition duration-300 hover:bg-mist disabled:opacity-70 shrink-0";

  const helpTextClasses = isLight
    ? "mt-3.5 sm:mt-4 text-xs sm:text-sm text-muted text-center leading-relaxed"
    : "mt-3.5 sm:mt-4 text-sm text-white/70";

  const liveRegionClasses = isLight
    ? "mt-3 min-h-[1.5rem] text-sm text-center"
    : "mt-3 min-h-[1.5rem] text-sm";

  const successClasses = isLight
    ? "inline-flex items-center justify-center gap-2 text-primary font-medium"
    : "inline-flex items-center gap-2 text-mist";

  const errorClasses = isLight
    ? "text-red-600 font-medium text-center"
    : "text-red-200";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(data.error ?? "Something went wrong.");
      }

      setStatus("success");
      setMessage("Thank you. We'll be in touch.");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    }
  }

  return (
    <div className={`w-full max-w-lg ${className}`.trim()}>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-3.5 sm:flex-row sm:gap-3"
      >
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <input
          id={inputId}
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email address"
          aria-describedby={helpId}
          className={inputClasses}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className={buttonClasses}
        >
          {status === "loading" ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : null}
          {buttonText}
          {status !== "loading" && (
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          )}
        </button>
      </form>

      {helpText && (
        <p id={helpId} className={helpTextClasses}>
          {helpText}
        </p>
      )}

      <div aria-live="polite" className={liveRegionClasses}>
        {status === "success" && (
          <p className={successClasses}>
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            {message}
          </p>
        )}
        {status === "error" && <p className={errorClasses}>{message}</p>}
      </div>
    </div>
  );
}
