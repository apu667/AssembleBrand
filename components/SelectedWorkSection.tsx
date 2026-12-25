import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Restaurant Website",
    category: "Hospitality · Web Design",
    url: "https://restaurant-landing-page-six-khaki.vercel.app/",
    image: "/images/portfolio/restaurant.webp",
  },
  {
    title: "Real Estate Website",
    category: "Real Estate · Web Design",
    url: "https://real-state-project-pi-eight.vercel.app/",
    image: "/images/portfolio/realestate.webp",
  },
  {
    title: "Healthcare Website",
    category: "Healthcare · Web Design",
    url: "https://health-landing-page-omega.vercel.app/",
    image: "/images/portfolio/healthcare.webp",
  },
];

export default function SelectedWorkSection() {
  return (
    <section id="work" className="section-y border-y border-line bg-white">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end md:gap-12">
          <div>
            <p className="eyebrow">Selected Work</p>
            <h2 className="section-title mt-4 max-w-[12ch]">
              Good work.
              <br />
              Real creativity.
            </h2>
          </div>
          <div className="max-w-[430px]">
            <p className="lede">
              Explore concept websites designed for different businesses and different audiences.
            </p>
            <p className="mt-2 text-[13px] font-medium uppercase tracking-[0.14em] text-[#4F7F1A]">
              Portfolio projects
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              data-hover-card
              className="group relative flex flex-col overflow-hidden rounded-[28px] border border-line bg-white transition-all duration-300 hover:border-brand hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.18)]"
            >
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} live website`}
                className="absolute inset-0 z-10"
              />

              <div className="relative aspect-[16/10] overflow-hidden bg-[#f2f2ee]">
                <Image
                  src={project.image}
                  alt={`${project.title} live website preview`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#4F7F1A]">
                  {project.category}
                </p>
                <h3 className="card-title mt-3 text-[22px] text-ink">
                  {project.title}
                </h3>
                <div className="mt-auto flex items-center gap-2 pt-6 text-[15px] font-medium text-ink transition-colors duration-300 group-hover:text-[#4F7F1A]">
                  <span>View Project</span>
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
