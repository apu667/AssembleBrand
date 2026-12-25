import { ArrowUpRight } from "lucide-react";

const faqs = [
  [
    "Which businesses do you work with?",
    "We work with restaurants, healthcare businesses, real estate companies, local businesses, e-commerce brands, and other service-based businesses.",
  ],
  [
    "What platforms do you manage?",
    "Our standard packages focus on Facebook and Instagram. Additional platforms can be discussed separately.",
  ],
  [
    "Do you create video reels?",
    "Video reels and video editing are not currently included in our standard packages.",
  ],
  [
    "Is the landing page included in every package?",
    "The free landing page is available with Growth and Premium plans, subject to a minimum three-month commitment.",
  ],
  [
    "Are domain and hosting included?",
    "Domain registration, hosting, and ongoing website maintenance are separate.",
  ],
  [
    "Do you guarantee business growth or sales?",
    "We focus on professional delivery, consistent content, transparent reporting, and continuous improvement. Specific sales or growth results cannot be guaranteed.",
  ],
  [
    "How does the 30-day money-back guarantee work?",
    "If we fail to deliver the agreed services during the eligible guarantee period, you may request a refund according to our published guarantee terms.",
  ],
  [
    "How do we communicate?",
    "We communicate through the agency’s available messaging and email channels during agreed working hours.",
  ],
];

export default function FAQSection() {
  return (
    <section id="faq" className="section-y bg-white">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">FAQ</p>
            <h2 className="section-title mt-4 max-w-[13ch]">
              Good questions deserve clear answers.
            </h2>
            <p className="lede mt-5 max-w-md">
              Everything you need to know before getting started.
            </p>
            <a
              href="mailto:assemblebrand1@gmail.com"
              className="group mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[14px] font-medium text-white transition-colors duration-300 hover:bg-brand hover:text-ink"
            >
              Ask us a question
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-[17px] font-medium leading-snug tracking-[-0.015em] text-ink marker:hidden sm:text-[19px] [&::-webkit-details-marker]:hidden">
                  {question}
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-white text-[18px] font-medium leading-none text-[#4F7F1A] transition-all duration-200 group-open:rotate-45 group-open:border-brand group-open:bg-brand group-open:text-ink"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pt-4 text-[15px] leading-8 text-[#555555] sm:text-base">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
