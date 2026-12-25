import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import { projects, services } from "@/lib/site-content";

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

type ServicePageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.name} | AssembleBrand`,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const relatedProjectSlugs: Record<string, string[]> = {
    "social-media-management": ["property-social-content-concept", "listing-video-campaign-concept"],
    "website-design-development": ["real-estate-website-concept"],
    "video-editing-production": ["listing-video-campaign-concept"],
    "branding-graphic-design": ["realtor-brand-identity-concept"],
    "digital-marketing-growth": ["real-estate-website-concept", "listing-video-campaign-concept"],
  };
  const relatedProjects = projects.filter((item) => relatedProjectSlugs[service.slug]?.includes(item.slug));

  return <main className="min-h-screen bg-[#FAFAF8]">
    <header className="border-b border-neutral-200 bg-white"><div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5"><Link href="/" className="text-lg font-extrabold tracking-tight">Assemble<span className="text-[#80B832]">Brand</span></Link><Link href="/#contact" className="rounded-full bg-neutral-950 px-5 py-3 text-sm font-semibold text-white">Let’s Talk <ArrowUpRight className="ml-1 inline" size={16}/></Link></div></header>
    <div className="mx-auto max-w-6xl px-6 py-14 sm:py-20"><Link href="/#services" className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-neutral-950"><ArrowLeft size={16}/> All Services</Link>
      <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_.9fr]"><div><p className="text-sm font-semibold uppercase tracking-[.2em] text-[#659D22]">AssembleBrand Services</p><h1 className="mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-neutral-950 sm:text-6xl">{service.title}</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">{service.description}</p><Link href="/#contact" className="mt-8 inline-flex items-center gap-3 rounded-full bg-neutral-950 px-6 py-4 text-sm font-bold text-white transition hover:bg-[#80B832] hover:text-neutral-950">Ask About {service.name}<ArrowUpRight size={18}/></Link></div>
        <aside className="rounded-3xl bg-white p-7 shadow-sm sm:p-9"><h2 className="text-xl font-bold">What this can help you do</h2><ul className="mt-6 space-y-4">{service.benefits.map((benefit) => <li key={benefit} className="flex gap-3 text-sm leading-6 text-neutral-600"><Check className="mt-0.5 shrink-0 text-[#75AC27]" size={18}/>{benefit}</li>)}</ul></aside>
      </div>
      <section className="mt-12 grid gap-5 sm:grid-cols-2">
        <article className="rounded-3xl border border-neutral-200 bg-white p-7"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#659D22]">For real estate</p><h2 className="mt-3 text-xl font-bold">A relevant use case</h2><p className="mt-3 text-sm leading-7 text-neutral-600">{service.realEstateExample}</p></article>
        <article className="rounded-3xl border border-neutral-200 bg-white p-7"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#659D22]">For small businesses</p><h2 className="mt-3 text-xl font-bold">A flexible approach</h2><p className="mt-3 text-sm leading-7 text-neutral-600">{service.smallBusinessExample}</p></article>
      </section>
      <section className="mt-5 grid gap-5 sm:grid-cols-2">
        <article className="rounded-3xl bg-neutral-950 p-7 text-white"><p className="text-xs font-bold uppercase tracking-[.18em] text-lime-400">The challenge</p><p className="mt-4 text-lg leading-8">{service.problem}</p></article>
        <article className="rounded-3xl bg-[#EAF4DC] p-7"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#659D22]">Our approach</p><p className="mt-4 text-lg leading-8 text-neutral-800">{service.solution}</p></article>
      </section>
      <section className="mt-5 rounded-3xl border border-neutral-200 bg-white p-7 sm:p-10"><h2 className="text-2xl font-bold">What we can include</h2><p className="mt-3 max-w-2xl leading-7 text-neutral-600">Every engagement is scoped to your goals. A project may include:</p><ul className="mt-7 grid gap-4 sm:grid-cols-2">{service.includes.map((item) => <li key={item} className="flex items-center gap-3 rounded-xl bg-[#FAFAF8] p-4 text-sm text-neutral-700"><Check className="shrink-0 text-[#75AC27]" size={17}/>{item}</li>)}</ul><p className="mt-7 text-sm leading-7 text-neutral-500">We’ll confirm deliverables, timing, and pricing before work begins. Scope and availability depend on your project requirements.</p></section>
      <section className="mt-16"><p className="text-sm font-semibold uppercase tracking-[.2em] text-[#659D22]">A collaborative process</p><h2 className="mt-3 text-3xl font-bold">How we’ll work together</h2><ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[["Discover", "Understand your business, audience, and goals."], ["Strategize", "Agree on priorities, scope, and creative direction."], ["Create", "Develop the work and review it together."], ["Grow", "Deliver the agreed work and discuss next steps."]].map(([step, copy], index) => <li key={step} className="rounded-2xl border border-neutral-200 bg-white p-5"><span className="text-sm font-bold text-[#75AC27]">0{index + 1}</span><h3 className="mt-3 font-bold">{step}</h3><p className="mt-2 text-sm leading-6 text-neutral-600">{copy}</p></li>)}</ol></section>
      <section className="mt-16"><div className="flex items-end justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-[.2em] text-[#659D22]">Concept work</p><h2 className="mt-3 text-3xl font-bold">A direction to explore</h2></div><p className="hidden max-w-md text-sm leading-6 text-neutral-500 sm:block">These are demonstrations, not client work or claimed results.</p></div><div className="mt-7 grid gap-5 sm:grid-cols-2">{relatedProjects.map((project) => <Link href={`/work/${project.slug}`} key={project.slug} className="group overflow-hidden rounded-3xl border border-neutral-200 bg-white"><div className="relative aspect-[1.5/1]"><Image src={project.image} alt={project.galleryAlt} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105"/><span className="absolute left-4 top-4 rounded-full bg-white px-3 py-2 text-xs font-semibold text-neutral-900">Concept Project</span></div><div className="p-5"><p className="text-xs font-semibold uppercase tracking-wider text-[#659D22]">{project.category}</p><h3 className="mt-2 text-lg font-bold">{project.title}</h3><p className="mt-2 text-sm leading-6 text-neutral-600">{project.description}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">View concept <ArrowUpRight size={16}/></span></div></Link>)}</div></section>
      <section className="mt-16 max-w-3xl"><p className="text-sm font-semibold uppercase tracking-[.2em] text-[#659D22]">Frequently asked questions</p><h2 className="mt-3 text-3xl font-bold">About {service.name.toLowerCase()}</h2><div className="mt-6 divide-y divide-neutral-200 border-y border-neutral-200"><details className="py-5"><summary className="cursor-pointer font-semibold">{service.faq[0]}</summary><p className="pt-3 text-sm leading-7 text-neutral-600">{service.faq[1]}</p></details><details className="py-5"><summary className="cursor-pointer font-semibold">Can I start with just this service?</summary><p className="pt-3 text-sm leading-7 text-neutral-600">Yes. You can ask about a single service or discuss a broader scope. We’ll clarify fit and deliverables before work begins.</p></details><details className="py-5"><summary className="cursor-pointer font-semibold">How is pricing determined?</summary><p className="pt-3 text-sm leading-7 text-neutral-600">Pricing depends on scope, deliverables, and support. We’ll prepare a custom quote after discussing your requirements.</p></details></div></section>
      <section className="mt-12 rounded-3xl bg-neutral-950 p-8 text-white sm:flex sm:items-center sm:justify-between sm:p-10"><div><h2 className="text-2xl font-bold">Let’s talk about your goals.</h2><p className="mt-2 text-sm leading-6 text-white/65">Tell us what you want to accomplish and we’ll discuss a useful next step.</p></div><Link href="/#contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#A5D65B] px-6 py-4 text-sm font-bold text-neutral-950 sm:mt-0">Start a Conversation<ArrowUpRight size={17}/></Link></section>
    </div>
  </main>;
}
