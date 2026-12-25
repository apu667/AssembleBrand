import LandingPageOfferDialog from "@/components/LandingPageOfferDialog";

export default function LandingPageBonus() {
  return (
    <section id="landing-page-bonus" className="section-y overflow-hidden bg-cream">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <p className="eyebrow">Landing page offer</p>
            <h2 className="section-title mt-4 max-w-[13ch]">
              Give your brand somewhere to go.
            </h2>
            <p className="lede mt-5 max-w-lg">
              Turn attention into action with a dedicated landing page designed around your business
              and your goals.
            </p>
            <p className="mt-5 text-[15px] font-medium leading-7 text-[#3A4A26]">
              FREE with eligible Growth and Premium plans.
              <br />
              <span className="font-medium text-subtle">
                Requires a minimum three-month commitment.
              </span>
            </p>
            <div className="mt-8">
              <LandingPageOfferDialog />
            </div>
          </div>

          <div
            role="img"
            aria-label="Illustration of a clean, mobile-friendly landing page layout"
            className="relative mx-auto w-full max-w-[560px]"
          >
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-brand-pale blur-3xl"
            />
            <div className="relative rounded-[28px] border border-line bg-white p-3 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.16)] sm:p-4">
              <div className="flex items-center gap-2 pb-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#DADAD4]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#DADAD4]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#DADAD4]" />
                <span className="ml-2 flex-1 rounded-full border border-line bg-cream px-3 py-1 text-[10px] font-medium text-[#888888]">
                  yourbusiness.com
                </span>
              </div>

              <div className="rounded-2xl border border-line bg-white p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-6 w-6 rounded-lg bg-ink" />
                    <span className="h-2 w-16 rounded-full bg-[#D6D6D0]" />
                  </div>
                  <div className="hidden gap-2 sm:flex">
                    <span className="h-1.5 w-9 rounded-full bg-[#E4E4DF]" />
                    <span className="h-1.5 w-9 rounded-full bg-[#E4E4DF]" />
                    <span className="h-1.5 w-9 rounded-full bg-[#E4E4DF]" />
                  </div>
                  <span className="h-6 w-16 rounded-full bg-brand" />
                </div>

                <div className="mt-5 rounded-xl bg-cream p-5 sm:p-6">
                  <div className="h-2 w-20 rounded-full bg-brand-pale" />
                  <div className="mt-4 space-y-2.5">
                    <div className="h-4 w-[85%] rounded-full bg-ink/90 sm:h-5" />
                    <div className="h-4 w-[65%] rounded-full bg-ink/90 sm:h-5" />
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="h-2 w-[90%] rounded-full bg-[#DCDCD6]" />
                    <div className="h-2 w-[72%] rounded-full bg-[#DCDCD6]" />
                  </div>
                  <div className="mt-5 flex items-center gap-2">
                    <span className="h-8 w-28 rounded-full bg-ink" />
                    <span className="h-8 w-24 rounded-full border border-line bg-white" />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3">
                  {[0, 1, 2].map((item) => (
                    <div key={item} className="rounded-xl border border-line bg-cream p-3">
                      <span className="block h-7 w-7 rounded-lg bg-brand-pale" />
                      <div className="mt-3 h-2 w-4/5 rounded-full bg-[#D6D6D0]" />
                      <div className="mt-2 h-2 w-3/5 rounded-full bg-[#E4E4DF]" />
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between rounded-xl bg-ink px-4 py-3">
                  <div className="h-2 w-24 rounded-full bg-white/40" />
                  <div className="h-6 w-20 rounded-full bg-brand" />
                </div>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="absolute -bottom-5 -left-4 hidden items-center gap-2 rounded-2xl border border-line bg-white px-4 py-3 shadow-lg sm:flex"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-pale text-[12px] font-medium text-[#4F7F1A]">
                ✓
              </span>
              <span className="block text-left">
                <span className="block text-xs font-medium text-ink">Mobile responsive</span>
                <span className="block text-[11px] text-subtle">Built to work on any screen</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
