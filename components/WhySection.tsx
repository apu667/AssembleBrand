import { BarChart3, CheckCircle2, MessageCircle, Palette } from "lucide-react";

const reasons = [
  {
    icon: Palette,
    title: "Built Around Your Brand",
    description: "Content tailored to your business, not generic templates.",
  },
  {
    icon: MessageCircle,
    title: "Clear Communication",
    description: "Know what's happening without chasing updates.",
  },
  {
    icon: BarChart3,
    title: "Transparent Reporting",
    description: "Understand your social media performance every month.",
  },
  {
    icon: CheckCircle2,
    title: "Reliable Delivery",
    description: "Get the services agreed in your plan, on time and with clear communication.",
  },
];

export default function WhySection() {
  return (
    <section id="why" className="section-y bg-[#0E0E0D] text-white">
      <div className="container-x">
        <div className="max-w-4xl">
          <p className="text-[12px] font-medium uppercase leading-none tracking-[0.2em] text-brand-light">
            Why AssembleBrand
          </p>
          <h2 className="section-title mt-5 text-[clamp(2.125rem,4.6vw,4rem)] text-white">
            Good content is only the{" "}
            <span className="text-brand">beginning.</span>
          </h2>
          <p className="subheading mt-5 text-[clamp(1.35rem,2.6vw,2rem)] text-white/85">
            Consistency makes the difference.
          </p>
          <p className="mt-6 max-w-2xl text-base leading-[1.75] text-white/70 sm:text-[17px]">
            A stronger social presence takes more than occasional posts. We help you stay visible,
            consistent and focused on what matters.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, description }, index) => (
            <article
              key={title}
              className="group bg-[#0E0E0D] p-7 transition-colors duration-300 hover:bg-[#161615] lg:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/15 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-ink">
                  <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="text-[13px] font-medium tracking-[0.14em] text-white/40">
                  0{index + 1}
                </span>
              </div>
              <h3 className="card-title mt-7 text-[20px] text-white">
                {title}
              </h3>
              <p className="mt-3 text-[15px] leading-7 text-white/70">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
