import { ArrowUpRight, Check } from "lucide-react";
import ContentDialog from "@/components/ContentDialog";

const offers = [
  {
    name: "Growth",
    price: "$349/month",
    includes: [
      "Custom landing page",
      "Up to 5 sections",
      "Mobile responsive design",
      "Contact form",
      "Social media integration",
      "Basic on-page SEO",
    ],
  },
  {
    name: "Premium",
    price: "$599/month",
    includes: [
      "Premium custom landing page",
      "Up to 8 sections",
      "Mobile responsive design",
      "Lead generation form",
      "WhatsApp integration",
      "Social media integration",
      "Basic on-page SEO",
      "Analytics setup",
    ],
  },
];

export default function LandingPageOfferDialog() {
  return (
    <ContentDialog
      id="landing-page-offer"
      label="Growth & Premium Plans"
      title="The landing page offer"
      trigger={
        <>
          Explore the Offer
          <ArrowUpRight size={17} aria-hidden="true" />
        </>
      }
      triggerClassName="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-ink py-2 pl-6 pr-2 text-[15px] font-medium text-white transition-colors hover:bg-[#9BCB38] hover:text-neutral-950"
    >
      <p className="text-sm leading-7 text-neutral-600">
        A free landing page is included with eligible Growth and Premium plans. Here is what each plan
        includes.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {offers.map((offer) => (
          <div key={offer.name} className="rounded-2xl border border-neutral-200 bg-[#FAFAF8] p-5">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="card-title text-lg text-neutral-950">{offer.name}</h3>
              <span className="text-xs font-medium text-neutral-500">{offer.price}</span>
            </div>
            <ul className="mt-4 space-y-2.5">
              {offer.includes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-neutral-700">
                  <Check size={16} className="mt-0.5 shrink-0 text-[#75AC27]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-5 text-xs leading-6 text-neutral-500">
        Free landing page is available with Growth and Premium plans with a minimum three-month commitment.
        Domain, hosting, and website maintenance are separate.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href="mailto:assemblebrand1@gmail.com"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#9BCB38] hover:text-neutral-950"
        >
          Get Started
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <a
          href="#pricing"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-neutral-300 px-5 py-3 text-sm font-medium text-neutral-950 transition hover:border-[#80B832] hover:bg-[#EAF4DC]"
        >
          Compare Plans
        </a>
      </div>
    </ContentDialog>
  );
}
