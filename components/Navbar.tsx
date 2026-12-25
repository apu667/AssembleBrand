"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const menu = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "Work", href: "#work" },
  { name: "Pricing", href: "#pricing" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "mailto:assemblebrand1@gmail.com" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("#home");

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => {
    const sections = menu
      .filter((item) => item.href.startsWith("#"))
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveItem(`#${visible.target.id}`);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.2, 0.5, 1] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream/85 backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="container-x flex h-[72px] items-center justify-between"
      >
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-[13px] bg-ink transition-transform duration-300 group-hover:rotate-3">
            <span className="text-[23px] font-bold tracking-tighter text-brand-light">A</span>
            <span className="absolute bottom-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-brand-light" />
          </div>
          <div className="flex flex-col">
            <span className="text-[20px] font-semibold leading-none tracking-[-0.055em] text-ink">
              Assemble<span className="text-[#659D22]">Brand</span>
            </span>
            <span className="mt-1 text-[8px] font-medium uppercase tracking-[2.2px] text-[#777777]">
              Creative Growth Studio
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-1 rounded-full border border-line bg-white p-1.5 lg:flex">
          {menu.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              aria-current={activeItem === item.href ? "location" : undefined}
              onClick={() => setActiveItem(item.href)}
              className={`rounded-full px-4 py-2 text-[13.5px] font-medium transition-all duration-300 xl:px-5 ${
                activeItem === item.href
                  ? "bg-ink text-white"
                  : "text-[#555555] hover:text-ink"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="hidden items-center lg:flex">
          <Link
            href="mailto:assemblebrand1@gmail.com"
            className="group inline-flex h-11 items-center gap-2 rounded-full bg-ink py-1.5 pl-5 pr-1.5 text-white transition-all duration-300 hover:bg-brand hover:text-ink"
          >
            <span className="text-[13.5px] font-medium">Let&apos;s Talk</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-ink transition-all duration-300 group-hover:bg-ink group-hover:text-white">
              <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:bg-brand-pale lg:hidden"
        >
          {isOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </nav>

      <div
        id="mobile-navigation"
        className={`absolute left-0 top-full w-full border-b border-line bg-white shadow-xl transition-all duration-300 lg:hidden ${
          isOpen
            ? "visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-3 opacity-0"
        }`}
      >
        <div className="space-y-2 px-5 py-6">
          {menu.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              aria-current={activeItem === item.href ? "location" : undefined}
              onClick={() => {
                setIsOpen(false);
                setActiveItem(item.href);
              }}
              className="flex items-center justify-between rounded-xl px-4 py-4 text-[16px] font-medium text-ink transition-colors hover:bg-cream"
            >
              {item.name}
              <ArrowUpRight size={18} className="text-[#777777]" aria-hidden="true" />
            </Link>
          ))}

          <Link
            href="mailto:assemblebrand1@gmail.com"
            onClick={() => setIsOpen(false)}
            className="mt-5 flex h-14 items-center justify-between rounded-full bg-ink px-6 text-[15px] font-medium text-white transition-colors hover:bg-brand hover:text-ink"
          >
            Let&apos;s Talk
            <ArrowUpRight size={19} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
