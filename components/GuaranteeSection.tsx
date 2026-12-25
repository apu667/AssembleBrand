import { Check, ShieldCheck } from "lucide-react";
import GuaranteeTermsDialog from "@/components/GuaranteeTermsDialog";

export default function GuaranteeSection() {
  return (
    <section id="guarantee" className="section-y bg-white">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[36px] bg-brand-pale p-7 sm:p-12 lg:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/50 blur-3xl"
          />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#4F7F1A]">
                <ShieldCheck size={32} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <p className="eyebrow mt-7">Guarantee</p>
              <h2 className="section-title mt-4 max-w-[14ch]">
                30-Day Money-Back Guarantee.
              </h2>
              <p className="subheading mt-5 text-[clamp(1.25rem,2vw,1.6rem)] text-ink">
                Confidence comes standard.
              </p>
            </div>

            <div className="lg:border-l lg:border-[#111111]/10 lg:pl-12">
              <p className="text-base leading-[1.75] text-[#3A4A26] sm:text-[17px]">
                We want you to feel confident about working with us. If we fail to deliver the agreed
                services during the eligible period, you can request a refund under our guarantee
                terms.
              </p>
              <p className="mt-4 text-[15px] leading-7 text-[#3A4A26]">
                The guarantee applies to agreed service delivery, not guaranteed sales or revenue.
              </p>
              <div className="mt-8 flex flex-col items-start gap-4">
                <GuaranteeTermsDialog />
                <p className="flex items-center gap-2 text-[13px] font-medium text-[#3A4A26]">
                  <Check size={15} className="shrink-0 text-[#4F7F1A]" aria-hidden="true" />
                  Clear conditions. No hidden surprises.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
