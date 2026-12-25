import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="section-y bg-cream">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[36px] bg-[#0E0E0D] px-6 py-16 text-center text-white sm:px-12 sm:py-20 lg:rounded-[44px] lg:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-64 w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/20 blur-[100px]"
          />
          <div className="relative">
            <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-brand-light">
              Let&apos;s get started
            </p>
            <h2 className="mx-auto mt-5 max-w-4xl text-[clamp(2.4rem,5vw,4.25rem)] font-medium leading-[1.05] tracking-[-0.05em]">
              Ready to be
              <br className="hidden sm:block" /> impossible to ignore?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-[1.75] text-white/75 sm:text-[17px]">
              Let&apos;s build a social presence your business can be proud of.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <a
                href="mailto:assemblebrand1@gmail.com"
                className="btn btn-lime group"
              >
                Let&apos;s Grow Your Brand
                <span className="btn-dot bg-ink text-white transition-colors duration-300 group-hover:bg-white group-hover:text-ink">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </a>
              <Link href="#work" className="btn btn-outline-light group">
                Explore Our Work
                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>

            <p className="mt-7 text-[13px] font-medium text-white/55 sm:text-sm">
              Clear pricing. Honest communication. Professional delivery.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
