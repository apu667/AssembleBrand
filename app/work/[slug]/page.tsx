import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { projects } from "@/lib/site-content";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

type ProjectPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} Concept Project`,
    description: project.description,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return <main className="min-h-screen bg-[#FAFAF8]">
    <header className="border-b border-neutral-200 bg-white"><div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5"><Link href="/" className="text-lg font-extrabold tracking-tight">Assemble<span className="text-[#80B832]">Brand</span></Link><Link href="/#contact" className="rounded-full bg-neutral-950 px-5 py-3 text-sm font-semibold text-white">Let’s Talk <ArrowUpRight className="ml-1 inline" size={16}/></Link></div></header>
    <article className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <Link href="/#work" className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-neutral-950"><ArrowLeft size={16}/> All Work</Link>
      <div className="mt-9 flex flex-wrap items-center gap-3"><span className="rounded-full bg-[#EAF4DC] px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#527E1D]">Concept Project</span><span className="text-sm text-neutral-500">{project.projectType}</span></div>
      <h1 className="mt-5 max-w-4xl text-4xl font-extrabold tracking-tight text-neutral-950 sm:text-6xl">{project.title}</h1>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-neutral-600">{project.overview}</p>
      <p className="mt-4 rounded-xl border border-neutral-200 bg-white px-5 py-4 text-sm leading-6 text-neutral-600">This is a demonstration concept. It is not client work, and it does not represent a real business, listing, testimonial, or measured result.</p>
      <figure className="mt-9"><div className="relative aspect-[16/8] overflow-hidden rounded-3xl bg-neutral-200"><Image src={project.image} alt={project.galleryAlt} fill sizes="(max-width: 1200px) 100vw, 1152px" preload className="object-cover"/></div><figcaption className="mt-3 text-xs text-neutral-500">Illustrative visual for this concept project.</figcaption></figure>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <section className="rounded-3xl bg-white p-7"><h2 className="text-xs font-bold uppercase tracking-[.18em] text-[#659D22]">Project Overview</h2><p className="mt-4 text-base leading-7 text-neutral-700">{project.overview}</p><p className="mt-5 text-sm text-neutral-500"><strong className="text-neutral-800">Project Type:</strong> {project.projectType}</p></section>
        <section className="rounded-3xl bg-white p-7"><h2 className="text-xs font-bold uppercase tracking-[.18em] text-[#659D22]">Creative Challenge</h2><p className="mt-4 text-base leading-7 text-neutral-700">{project.challenge}</p></section>
        <section className="rounded-3xl bg-white p-7"><h2 className="text-xs font-bold uppercase tracking-[.18em] text-[#659D22]">Our Approach</h2><p className="mt-4 text-base leading-7 text-neutral-700">{project.approach}</p></section>
        <section className="rounded-3xl bg-white p-7"><h2 className="text-xs font-bold uppercase tracking-[.18em] text-[#659D22]">Design Process</h2><ol className="mt-4 space-y-3">{project.process.map((step, index) => <li key={step} className="flex gap-3 text-sm leading-6 text-neutral-700"><span className="font-bold text-[#659D22]">0{index + 1}</span>{step}</li>)}</ol></section>
      </div>
      <section className="mt-8 rounded-3xl bg-white p-7"><h2 className="text-2xl font-bold">Final Deliverables</h2><p className="mt-2 text-sm leading-6 text-neutral-600">Illustrative deliverables shown for this concept only; real project scope is agreed before work begins.</p><ul className="mt-6 grid gap-3 sm:grid-cols-2">{project.deliverables.map((item) => <li key={item} className="flex items-center gap-3 rounded-xl bg-[#FAFAF8] p-4 text-sm text-neutral-700"><Check size={17} className="shrink-0 text-[#75AC27]"/>{item}</li>)}</ul></section>
      <section className="mt-8"><h2 className="text-2xl font-bold">Project Gallery</h2><p className="mt-2 text-sm text-neutral-600">Illustrative visuals selected to show the concept direction.</p><div className="mt-5 grid gap-5 md:grid-cols-2"><div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-neutral-200"><Image src={project.image} alt={project.galleryAlt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover"/></div><div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-neutral-200"><Image src={project.galleryImage} alt={`Supporting illustrative visual for ${project.title}`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover"/></div></div></section>
      <section className="mt-12 rounded-3xl bg-neutral-950 p-8 text-white sm:flex sm:items-center sm:justify-between sm:p-10"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-lime-400">Have a similar goal?</p><h2 className="mt-3 text-2xl font-bold">Start a conversation about your project.</h2><p className="mt-2 text-sm leading-6 text-white/65">We’ll discuss your needs and confirm scope before any work begins.</p></div><Link href="/#contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#A5D65B] px-6 py-4 text-sm font-bold text-neutral-950 sm:mt-0">Start a Similar Project<ArrowUpRight size={17}/></Link></section>
    </article>
  </main>;
}
