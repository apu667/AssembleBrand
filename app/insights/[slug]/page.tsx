import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { articles } from "@/lib/site-content";

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

type InsightPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: InsightPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/insights/${article.slug}` },
  };
}

export default async function InsightPage({ params }: InsightPageProps) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  return <main className="min-h-screen bg-white">
    <header className="border-b border-neutral-200"><div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5"><Link href="/" className="text-lg font-extrabold tracking-tight">Assemble<span className="text-[#80B832]">Brand</span></Link><Link href="/#contact" className="text-sm font-semibold">Let’s Talk <ArrowUpRight className="inline" size={16}/></Link></div></header>
    <article className="mx-auto max-w-3xl px-6 py-14 sm:py-20"><Link href="/#blog" className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-neutral-950"><ArrowLeft size={16}/> All Insights</Link><p className="mt-12 text-sm font-bold uppercase tracking-[.2em] text-[#659D22]">{article.category} · AssembleBrand Insights</p><h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-neutral-950 sm:text-6xl">{article.title}</h1><p className="mt-6 text-lg leading-8 text-neutral-600">{article.excerpt}</p><div className="mt-10 space-y-6">{article.paragraphs.map((paragraph) => <p key={paragraph} className="text-base leading-8 text-neutral-700">{paragraph}</p>)}</div><p className="mt-8 text-sm leading-7 text-neutral-600">Explore how this could apply to your business through our <Link className="font-semibold text-[#527E1D] underline underline-offset-4" href={`/services/${article.serviceSlug}`}>{article.category.toLowerCase()} services</Link>.</p><aside className="mt-14 rounded-3xl bg-[#EAF4DC] p-7 sm:p-9"><h2 className="text-2xl font-bold">Want to make this useful for your business?</h2><p className="mt-3 text-sm leading-7 text-neutral-600">Share what you’re working toward and we’ll talk through a practical next step.</p><Link href="/#contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-neutral-950 px-6 py-4 text-sm font-bold text-white">Start a Conversation<ArrowUpRight size={17}/></Link></aside></article>
  </main>;
}
