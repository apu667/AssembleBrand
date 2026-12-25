
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/site-content";

export default function WorkSection() {
  return (
    <section id="work" className="bg-[#FAFAF8] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#75AC27]">
              Selected Work
            </span>
            <h2 className="mt-5 text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl">
              Creativity That <span className="text-[#80B832]">Speaks.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-8 text-neutral-500">
            Explore the kind of brand systems and digital experiences we can create across branding, websites, social content, and campaigns. The examples below are concept studies, not client work.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-12">
          {projects.map((project, index) => (
            <article key={project.title} data-hover-card className={`${project.className} overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-neutral-200/70 md:bg-transparent md:shadow-none md:ring-0`}>
              <div className="group relative overflow-hidden bg-neutral-200 md:rounded-3xl">
                <div data-reveal-image className="relative aspect-[1.35/1] overflow-hidden transition-transform duration-700 group-hover:scale-[1.025]">
                  <Image
                    src={project.image}
                    alt={project.galleryAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-0 hidden bg-gradient-to-t from-black/70 via-black/5 to-transparent opacity-90 md:block" />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-2 text-[11px] font-semibold leading-4 text-neutral-900 shadow-sm md:left-6 md:top-6 md:px-4 md:text-xs">
                  {project.category} · Concept Project
                </span>
                <div className="absolute bottom-0 left-0 right-0 hidden items-end justify-between gap-4 p-6 md:flex md:p-8">
                  <div>
                    <span className="text-sm text-white/70">Demonstration concept 0{index + 1}</span>
                    <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 max-w-sm text-sm leading-6 text-white/75">
                      {project.description}
                    </p>
                  </div>
                  <Link href={`/work/${project.slug}`} aria-label={`View ${project.title} concept project`} className="flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-[#A5D65B]">
                    View Concept <ArrowUpRight size={17} />
                  </Link>
                </div>
              </div>
              <div className="grid gap-3 p-5 md:hidden">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#659D22]">Demonstration concept 0{index + 1}</p>
                <h3 className="text-xl font-bold leading-tight text-neutral-950">{project.title}</h3>
                <p className="text-sm leading-6 text-neutral-600">{project.description}</p>
                <Link href={`/work/${project.slug}`} aria-label={`View ${project.title} concept project`} className="mt-1 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-neutral-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#80B832] hover:text-neutral-950">
                  View Concept <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="mailto:assemblebrand1@gmail.com"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-7 py-4 text-sm font-semibold text-neutral-950 transition hover:border-[#80B832] hover:bg-[#EAF4DC]"
          >
            Start Your Project <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
