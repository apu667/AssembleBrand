import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Lightbulb, MessagesSquare } from "lucide-react";

const values = [
  {
    icon: Lightbulb,
    title: "Creative thinking",
    description: "Fresh ideas and thoughtful design for every project.",
  },
  {
    icon: MessagesSquare,
    title: "Clear communication",
    description: "Updates and decisions explained in plain language.",
  },
  {
    icon: CheckCircle2,
    title: "Consistent execution",
    description: "Agreed work delivered on time, month after month.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-y overflow-hidden bg-white">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-[.95fr_1.05fr] lg:gap-20">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -left-10 -top-10 h-64 w-64 rounded-full bg-brand-pale blur-3xl"
            />
            <div className="relative aspect-[4/4.2] overflow-hidden rounded-[32px]">
              <Image
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
                alt="Creative team collaborating on a project"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-7 right-4 max-w-[250px] rounded-2xl bg-ink p-6 text-white shadow-xl sm:right-0">
              <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-white/55">
                Our philosophy
              </p>
              <p className="subheading mt-2 text-[21px]">
                Your Brand. Better Assembled.
              </p>
            </div>
          </div>

          <div>
            <p className="eyebrow">About AssembleBrand</p>

            <h2 className="section-title mt-4">
              Good ideas deserve <span className="text-[#5F961F]">great execution.</span>
            </h2>

            <p className="lede mt-7 max-w-xl">
              Your brand deserves more than random posts. We combine creative thinking, thoughtful
              content and consistent management to help your business show up with confidence.
            </p>

            <ul className="mt-9 space-y-6">
              {values.map((value) => {
                const Icon = value.icon;

                return (
                  <li key={value.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-pale text-[#4F7F1A]">
                      <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="card-title text-[18px] text-ink">
                        {value.title}
                      </h3>
                      <p className="mt-1 text-[15px] leading-7 text-subtle">{value.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <Link
              href="mailto:assemblebrand1@gmail.com"
              className="btn btn-dark group mt-10"
            >
              Get to Know Us
              <span className="btn-dot bg-brand text-ink group-hover:bg-ink group-hover:text-white">
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
