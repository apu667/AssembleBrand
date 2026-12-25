import {
  Briefcase,
  Building2,
  Dumbbell,
  ShoppingBag,
  Stethoscope,
  Store,
  Users,
  UtensilsCrossed,
} from "lucide-react";

const industries = [
  { icon: UtensilsCrossed, label: "Restaurants" },
  { icon: Stethoscope, label: "Healthcare" },
  { icon: Building2, label: "Real Estate" },
  { icon: Dumbbell, label: "Fitness" },
  { icon: ShoppingBag, label: "E-commerce" },
  { icon: Store, label: "Local Businesses" },
  { icon: Briefcase, label: "Professional Services" },
  { icon: Users, label: "Small Businesses" },
];

export default function TrustSection() {
  return (
    <section className="section-y border-b border-line bg-white">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr] lg:items-end lg:gap-12">
          <div>
            <p className="eyebrow">Industries</p>
            <h2 className="section-title mt-4 max-w-[15ch]">
              Built for businesses shaping tomorrow.
            </h2>
          </div>
          <p className="lede max-w-md lg:justify-self-end">
            From local businesses to growing brands, we help you show up with confidence.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-4">
          {industries.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="group flex flex-col items-start gap-5 bg-white px-5 py-7 transition-colors duration-300 hover:bg-brand-pale/60 sm:px-7 sm:py-8"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-pale text-[#4F7F1A] transition-colors duration-300 group-hover:bg-brand group-hover:text-ink">
                <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span className="text-[15px] font-medium leading-snug tracking-[-0.01em] text-ink">
                {label}
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-[13px] font-medium leading-6 text-subtle">
          Standard packages focus on Facebook and Instagram. Additional platforms can be discussed
          separately.
        </p>
      </div>
    </section>
  );
}
