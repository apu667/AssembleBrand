
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { articles } from "@/lib/site-content";

const images = [
  "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=900&q=85",
];

export default function InsightsSection() {
  return (
    <section id="blog" className="bg-[#FAFAF8] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#75AC27]">
              Ideas & Insights
            </span>
            <h2 className="mt-5 text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl">
              Think Better. <span className="text-[#80B832]">Grow Better.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-8 text-neutral-500">
            Useful ideas, creative inspiration, and practical insights to help
            your business move forward.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <article key={article.title} data-hover-card className="group">
              <div data-reveal-image className="aspect-[1.45/1] overflow-hidden rounded-3xl bg-neutral-200 transition-transform duration-700 group-hover:scale-[1.025]">
                <Image
                  src={images[index]}
                  alt={article.title}
                  width={900}
                  height={620}
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-6 flex items-center justify-between gap-3">
                <span className="rounded-full bg-[#EAF4DC] px-4 py-2 text-xs font-semibold text-[#659D22]">
                  {article.category}
                </span>
                <span className="text-xs text-neutral-400">AssembleBrand Insights</span>
              </div>

              <h3 className="mt-5 text-xl font-bold leading-snug text-neutral-950 transition group-hover:text-[#659D22]">
                {article.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-neutral-500">
                {article.excerpt}
              </p>

              <Link
                href={`/insights/${article.slug}`}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-neutral-950"
              >
                Read Article
                <ArrowUpRight
                  size={17}
                  className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
