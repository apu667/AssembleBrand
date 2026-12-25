import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const navigation = [
  ["Home", "#home"],
  ["Services", "#services"],
  ["Work", "#work"],
  ["Pricing", "#pricing"],
  ["About", "#about"],
  ["Contact", "mailto:assemblebrand1@gmail.com"],
];

const services = [
  "Social Media Management",
  "Content Creation",
  "Content Strategy",
  "Post Scheduling",
  "Performance Reporting",
  "Landing Page Development",
];

export default function Footer() {
  return (
    <footer className="bg-[#0B0B0A] text-white">
      <div className="container-x pb-8 pt-16 sm:pt-20">
        <div className="grid gap-10 pb-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_.7fr_1fr_1fr] lg:gap-8">
          <div>
            <Link href="#home" className="inline-block text-[26px] font-semibold tracking-[-0.055em]">
              Assemble<span className="text-brand-light">Brand</span>
            </Link>
            <p className="mt-5 max-w-sm text-[15px] leading-7 text-white/65">
              We help ambitious businesses get noticed through thoughtful content, consistent social
              media, and creative digital experiences.
            </p>
          </div>

          <div>
            <h3 className="text-[12px] font-medium uppercase tracking-[0.16em] text-white/45">
              Explore
            </h3>
            <ul className="mt-5 space-y-3.5">
              {navigation.map(([label, href]) => (
                <li key={label}>
                  <Link
                    className="text-[15px] text-white/70 transition-colors hover:text-white"
                    href={href}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] font-medium uppercase tracking-[0.16em] text-white/45">
              Services
            </h3>
            <ul className="mt-5 space-y-3.5">
              {services.map((label) => (
                <li key={label}>
                  <Link
                    className="text-[15px] text-white/70 transition-colors hover:text-white"
                    href="#services"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] font-medium uppercase tracking-[0.16em] text-white/45">
              Get in Touch
            </h3>
            <p className="mt-5 text-[15px] leading-7 text-white/65">
              Tell us about your business and goals by email.
            </p>
            <a
              href="mailto:assemblebrand1@gmail.com"
              className="mt-4 inline-flex text-[15px] font-medium text-brand-light transition-colors hover:text-white"
            >
              assemblebrand1@gmail.com
            </a>
            <a
              href="mailto:assemblebrand1@gmail.com"
              className="mt-4 flex w-fit items-center gap-2 text-[15px] font-medium text-white/80 transition-colors hover:text-brand-light"
            >
              Send a Project Inquiry <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 pt-6 text-[13px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© AssembleBrand. All rights reserved.</p>
          <p>Creative content. Consistent management.</p>
        </div>
      </div>
    </footer>
  );
}
