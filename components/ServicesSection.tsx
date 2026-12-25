import {
  BarChart3,
  CalendarClock,
  Compass,
  MonitorSmartphone,
  Palette,
  Share2,
} from "lucide-react";

const services = [
  {
    icon: Share2,
    title: "Social Media Management",
    line: "Show up consistently. Stay relevant.",
  },
  {
    icon: Palette,
    title: "Content Creation",
    line: "Thoughtful visuals that make people stop scrolling.",
  },
  {
    icon: Compass,
    title: "Content Strategy",
    line: "A clearer direction for everything you publish.",
  },
  {
    icon: CalendarClock,
    title: "Post Scheduling",
    line: "The right content, consistently delivered.",
  },
  {
    icon: BarChart3,
    title: "Performance Reporting",
    line: "Know what's working. Know what comes next.",
  },
  {
    icon: MonitorSmartphone,
    title: "Landing Page Development",
    line: "Turn attention into meaningful action.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="section-y bg-cream">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end md:gap-12">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 className="section-title mt-4 max-w-[14ch]">
              Everything you need to stand out.
            </h2>
          </div>
          <p className="lede max-w-[460px]">
            Strategy, content and consistent management&mdash;all designed to make your brand easier
            to notice and remember.
          </p>
        </div>

        <ul className="mt-12 border-t border-line">
          {services.map(({ icon: Icon, title, line }, index) => (
            <li
              key={title}
              className="group grid items-center gap-3 border-b border-line py-6 transition-colors duration-300 hover:bg-white sm:grid-cols-[2.75rem_1fr_1.15fr_auto] sm:gap-8 sm:px-4 lg:py-7"
            >
              <span className="hidden text-[13px] font-medium tracking-[0.14em] text-[#999999] sm:block">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-pale text-[#4F7F1A] transition-colors duration-300 group-hover:bg-brand group-hover:text-ink">
                  <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="text-[22px] font-medium leading-[1.15] tracking-[-0.035em] text-ink transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#4F7F1A] sm:text-[26px] lg:text-[28px]">
                  {title}
                </h3>
              </div>
              <p className="text-[15px] leading-7 text-subtle">{line}</p>
              <span
                aria-hidden="true"
                className="hidden h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-all duration-300 group-hover:translate-x-1 group-hover:border-brand group-hover:bg-brand sm:flex"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
