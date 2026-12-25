const steps = [
  ["01", "Discover", "We learn about your business, audience and goals."],
  ["02", "Create", "We develop content that reflects your brand."],
  ["03", "Publish", "We organize and schedule your approved content."],
  ["04", "Improve", "We review performance and refine the next steps."],
];

export default function ProcessSection() {
  return (
    <section id="process" className="section-y bg-cream">
      <div className="container-x">
        <div className="max-w-3xl">
          <p className="eyebrow">How it works</p>
          <h2 className="section-title mt-4 max-w-[15ch]">
            From first idea to lasting impression.
          </h2>
          <p className="lede mt-5 max-w-xl">
            A simple process that keeps your brand moving forward.
          </p>
        </div>

        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-10">
          {steps.map(([number, title, copy]) => (
            <li key={number} className="relative flex flex-col border-t-2 border-ink pt-7">
              <span
                aria-hidden="true"
                className="absolute -top-[3px] left-0 h-1 w-12 rounded-full bg-brand"
              />
              <span className="text-[44px] font-medium leading-none tracking-[-0.055em] text-ink lg:text-[52px]">
                {number}
              </span>
              <h3 className="subheading mt-6 text-[24px] text-ink sm:text-[26px]">
                {title}
              </h3>
              <p className="mt-3 max-w-[270px] text-[15px] leading-7 text-subtle sm:text-base">
                {copy}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
