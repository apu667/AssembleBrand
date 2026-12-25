import { ArrowUpRight } from "lucide-react";
import ContentDialog from "@/components/ContentDialog";

const terms = [
  "Applies to eligible first-time clients during the first 30 days.",
  "Covers failure to deliver agreed services according to the approved scope.",
  "Refund requests must be submitted within the first 30 days.",
  "Third-party costs such as domain registration, hosting, and advertising spend are excluded.",
  "Sales, revenue, follower counts, viral reach, and specific business growth are not guaranteed.",
  "Client-related delays, missing approvals, and scope changes are handled according to the service agreement.",
  "Free landing page eligibility and refund treatment are clearly explained in the final agreement.",
];

export default function GuaranteeTermsDialog() {
  return (
    <ContentDialog
      id="guarantee-terms"
      label="30-Day Money-Back Guarantee"
      title="Guarantee terms"
      trigger={
        <>
          Read Guarantee Terms
          <ArrowUpRight size={16} aria-hidden="true" />
        </>
      }
      triggerClassName="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#9BCB38] hover:text-neutral-950"
    >
      <p className="text-sm leading-7 text-neutral-600">
        This guarantee covers the delivery of the agreed services. It does not guarantee sales, revenue,
        follower counts, or specific business growth.
      </p>
      <ol className="mt-5 space-y-3">
        {terms.map((term, index) => (
          <li key={term} className="flex gap-3 text-sm leading-6 text-neutral-700">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EAF4DC] text-xs font-medium text-[#659D22]">
              {index + 1}
            </span>
            <span>{term}</span>
          </li>
        ))}
      </ol>
      <p className="mt-6 rounded-2xl bg-[#FAFAF8] p-4 text-xs leading-6 text-neutral-500">
        This summary is for general guidance. Final terms are confirmed in your service agreement.
      </p>
    </ContentDialog>
  );
}
