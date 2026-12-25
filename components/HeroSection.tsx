import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-cream">
      {/* Soft lime wash behind the collage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-1/4 h-[620px] w-[620px] rounded-full bg-brand-pale/70 blur-[130px]"
      />

      <div className="container-x relative flex min-h-[720px] items-center py-14 lg:min-h-[780px] lg:py-16">
        <div className="grid w-full items-center gap-14 lg:grid-cols-[48%_52%] lg:gap-4">
          {/* LEFT — TYPOGRAPHY */}
          <div className="relative z-10">
            <p className="hero-fade hero-d1 eyebrow">
              Social media management &amp; creative studio
            </p>

            <h1 className="hero-title hero-fade hero-d2 mt-6 text-[clamp(44px,10.5vw,64px)] lg:text-[clamp(60px,5.75vw,80px)]">
              <span className="block">Make your brand</span>
              <span className="block">impossible to</span>
              <span className="relative inline-block">
                <span className="relative z-10 text-[#5F961F]">ignore.</span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 left-0 z-0 h-[0.1em] w-full rounded-full bg-brand"
                />
              </span>
            </h1>

            <p className="hero-fade hero-d3 mt-7 text-[clamp(1.125rem,1.6vw,1.375rem)] font-medium tracking-[-0.02em] text-ink">
              We create. We manage. You grow.
            </p>

            <p className="hero-fade hero-d3 lede mt-3 max-w-[470px]">
              Creative content and social media management for businesses ready to get noticed and
              grow.
            </p>

            <div className="hero-fade hero-d4 mt-9 flex flex-wrap items-center gap-3">
              <a href="mailto:assemblebrand1@gmail.com" className="btn btn-dark group">
                Let&apos;s Grow Your Brand
                <span className="btn-dot bg-brand text-ink group-hover:bg-ink group-hover:text-white">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </a>

              <Link href="#work" className="btn btn-outline group">
                Explore Our Work
                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>

            <p className="hero-fade hero-d4 mt-7 text-sm font-medium text-subtle">
              Creative content. Consistent management. More room to grow.
            </p>
          </div>

          {/* RIGHT — THREE-IMAGE EDITORIAL COLLAGE */}
          <div className="relative mx-auto h-[430px] w-full max-w-[680px] sm:h-[620px] lg:h-[680px]">
            {/* Large lime organic blob */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-[44%_56%_62%_38%/50%_42%_58%_50%] bg-brand-pale sm:h-[560px] sm:w-[560px] lg:h-[600px] lg:w-[600px]"
            />

            {/* Circular outline */}
            <div
              aria-hidden="true"
              className="absolute right-6 top-4 h-24 w-24 rounded-full border-2 border-ink/10 sm:h-32 sm:w-32"
            />

            {/* Four-point star */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="absolute right-0 top-0 h-8 w-8 rotate-12 text-[#80B832] sm:h-10 sm:w-10"
              fill="currentColor"
            >
              <path d="M12 0 L13.5 9 L24 12 L13.5 15 L12 24 L10.5 15 L0 12 L10.5 9 Z" />
            </svg>

            {/* Hand-drawn curved arrow sweeping above the photos */}
            <svg
              aria-hidden="true"
              viewBox="0 0 240 140"
              className="absolute -top-4 left-0 z-40 h-24 w-44 text-[#80B832] sm:h-28 sm:w-52"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 118 C 40 96, 70 52, 138 40 C 168 34, 196 36, 222 48" />
              <path d="M205 28 L224 47 L200 56" />
            </svg>

            {/* Minimal zigzag */}
            <svg
              aria-hidden="true"
              viewBox="0 0 60 14"
              className="absolute bottom-5 left-2 z-40 h-4 w-16 text-[#80B832]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="2,12 12,2 22,12 32,2 42,12 52,2 58,8" />
            </svg>

            {/* Main photograph — creative business team */}
            <div className="absolute left-1/2 top-1/2 z-20 w-[78%] max-w-[500px] -translate-x-1/2 -translate-y-1/2 -rotate-[2deg] transition-transform duration-500 hover:-rotate-[0.5deg] sm:w-[74%]">
              <div className="motion-safe:animate-[heroReveal_0.7s_cubic-bezier(0.22,1,0.36,1)_both] overflow-hidden rounded-xl border-[5px] border-white bg-white shadow-[0_32px_70px_-20px_rgba(0,0,0,0.32)] [animation-delay:120ms]">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/hero/creative-business-team.webp"
                    alt="Creative business team working on a laptop, arranging visual content and filming with a smartphone"
                    fill
                    preload
                    sizes="(max-width: 1024px) 74vw, 500px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Supporting photograph — social media engagement */}
            <div className="absolute left-0 top-[8%] z-30 w-[50%] max-w-[310px] -rotate-[8deg] transition-transform duration-500 hover:-rotate-[5deg] sm:top-[2%] sm:w-[46%]">
              <div className="motion-safe:animate-[heroReveal_0.7s_cubic-bezier(0.22,1,0.36,1)_both] overflow-hidden rounded-xl border-[5px] border-white bg-white shadow-[0_26px_56px_-18px_rgba(0,0,0,0.28)] [animation-delay:300ms]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/hero/social-media-engagement.webp"
                    alt="Woman using a smartphone inside a social media post frame with engagement icons"
                    fill
                    sizes="(max-width: 1024px) 50vw, 310px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Supporting photograph — social media business growth */}
            <div className="absolute bottom-[6%] right-0 z-30 w-[48%] max-w-[300px] rotate-[8deg] transition-transform duration-500 hover:rotate-[5deg] sm:bottom-[7%] sm:w-[45%]">
              <div className="motion-safe:animate-[heroReveal_0.7s_cubic-bezier(0.22,1,0.36,1)_both] overflow-hidden rounded-xl border-[5px] border-white bg-white shadow-[0_26px_56px_-18px_rgba(0,0,0,0.3)] [animation-delay:440ms]">
                <div className="relative aspect-[3/2] w-full">
                  <Image
                    src="/images/hero/social-media-business-growth.webp"
                    alt="Female business owner using a smartphone and laptop with floating social media platform icons"
                    fill
                    sizes="(max-width: 1024px) 48vw, 300px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes heroReveal {
          0% { opacity: 0; transform: translateY(18px) scale(0.96); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes heroFadeUp {
          0% { opacity: 0; transform: translateY(16px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .hero-fade { animation: heroFadeUp 0.7s cubic-bezier(0.22,1,0.36,1) both; }
        .hero-d1 { animation-delay: 0.05s; }
        .hero-d2 { animation-delay: 0.15s; }
        .hero-d3 { animation-delay: 0.25s; }
        .hero-d4 { animation-delay: 0.35s; }
      `}</style>
    </section>
  );
};

export default HeroSection;
