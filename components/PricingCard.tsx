import { ArrowUpRight, Check, Sparkles } from "lucide-react";

export type PricingPlan = {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
};

export default function PricingCard({ plan }: { plan: PricingPlan }) {
  const { name, price, description, features, cta, popular = false } = plan;

  return (
    <article
      data-hover-card
      className={`relative flex w-full flex-col rounded-[28px] border bg-white p-7 sm:p-8 ${
        popular
          ? "border-2 border-brand shadow-[0_24px_60px_-24px_rgba(101,157,34,0.35)]"
          : "border-line"
      }`}
    >
      {popular ? (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink">
          Most Popular
        </span>
      ) : null}

      <h3 className="card-title text-[24px] text-ink">{name}</h3>
      <p className="mt-2 min-h-14 text-[15px] leading-7 text-[#5C5C5C]">{description}</p>

      <p className="mt-5 flex items-end gap-2">
        <span className="price-amount text-[52px] text-ink sm:text-[56px]">
          {price}
        </span>
        <span className="pb-1.5 text-[15px] font-medium text-subtle">/month</span>
      </p>

      <ul className="mt-7 flex-1 space-y-3 border-t border-line pt-6">
        {features.map((feature) =>
          feature === "FREE Landing Page" ? (
            <li
              key={feature}
              className="flex items-center gap-3 rounded-xl bg-brand-pale px-3 py-2.5 text-[15px] font-medium leading-6 text-[#3F6614]"
            >
              <Sparkles size={17} className="shrink-0 text-[#4F7F1A]" aria-hidden="true" />
              {feature}
            </li>
          ) : (
            <li key={feature} className="flex items-start gap-3 text-[15px] leading-6 text-[#333333]">
              <Check
                size={18}
                strokeWidth={2.4}
                className="mt-0.5 shrink-0 text-[#4F7F1A]"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ),
        )}
      </ul>

      <a
        href="mailto:assemblebrand1@gmail.com"
        aria-label={`${cta} with the ${name} plan`}
        className={`mt-8 inline-flex h-[54px] w-full items-center justify-center gap-2 rounded-full text-[15px] font-medium transition-colors duration-300 ${
          popular
            ? "bg-brand text-ink hover:bg-ink hover:text-white"
            : "bg-ink text-white hover:bg-brand hover:text-ink"
        }`}
      >
        {cta}
        <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    </article>
  );
}
