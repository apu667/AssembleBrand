import PricingCard, { type PricingPlan } from "@/components/PricingCard";

const plans: PricingPlan[] = [
  {
    name: "Starter",
    price: "$199",
    description: "Perfect for businesses building their online presence.",
    features: [
      "8 Custom Posts",
      "4 Carousel Posts",
      "4 Story Designs",
      "12 Captions",
      "Content Calendar",
      "Post Scheduling",
      "Monthly Report",
    ],
    cta: "Get Started",
  },
  {
    name: "Growth",
    price: "$349",
    description: "For businesses ready to grow with consistency and confidence.",
    features: [
      "12 Custom Posts",
      "4 Carousel Posts",
      "8 Story Designs",
      "16 Captions",
      "Content Strategy",
      "Content Calendar",
      "Post Scheduling",
      "Competitor Research",
      "Basic Engagement",
      "Monthly Report",
      "FREE Landing Page",
    ],
    cta: "Choose Growth",
    popular: true,
  },
  {
    name: "Premium",
    price: "$599",
    description: "For businesses ready to strengthen their brand and scale their online presence.",
    features: [
      "20 Custom Posts",
      "8 Carousel Posts",
      "16 Story Designs",
      "28 Captions",
      "Advanced Strategy",
      "Content Calendar",
      "Post Scheduling",
      "Competitor Research",
      "Extended Engagement",
      "Monthly Report",
      "FREE Landing Page",
    ],
    cta: "Go Premium",
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="section-y bg-cream">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Pricing</p>
          <h2 className="section-title mt-4">
            Big-brand energy.
            <br />
            Small-business pricing.
          </h2>
          <p className="lede mx-auto mt-5 max-w-xl">
            Choose the level of support that fits your business.
          </p>
        </div>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} />
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-4xl rounded-2xl border border-line bg-white px-6 py-5 text-center text-sm leading-7 text-[#555555]">
          Free landing page requires a minimum three-month commitment. Domain, hosting, and
          maintenance are separate. Video editing, reels, and paid advertising are not included.
        </p>
      </div>
    </section>
  );
}
