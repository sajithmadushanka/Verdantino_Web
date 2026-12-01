/**
 * VERDANTINO — Newsletter / Updates Subscription Section (Section 08)
 *
 * Placed near the bottom of the homepage before the footer.
 * Reuses the existing SubscribeForm component connected to SheetDB.
 */

import SectionHeading from "@/components/ui/SectionHeading";
import SubscribeForm from "@/components/SubscribeForm";

export default function Newsletter() {
  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-heading"
      className="scroll-mt-20 border-t border-border/60 bg-mist px-6 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-3xl text-center">
        <SectionHeading
          eyebrow="STAY CONNECTED"
          heading="Grow With VERDANTINO"
          description="Subscribe to receive fresh growing inspiration, microgreen updates, practical cultivation tips, and news from VERDANTINO."
          align="center"
          headingId="newsletter-heading"
        />

        <div className="mt-8 sm:mt-10 flex justify-center">
          <SubscribeForm
            buttonText="Subscribe"
            helpText="Occasional updates only. No spam. Unsubscribe whenever you like."
            variant="light"
            className="mx-auto"
          />
        </div>
      </div>
    </section>
  );
}
