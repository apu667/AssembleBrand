import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return <main className="grid min-h-screen place-items-center bg-[#FAFAF8] px-6 py-20 text-center">
    <div className="max-w-xl"><p className="text-sm font-bold uppercase tracking-[.2em] text-[#659D22]">404 · Page not found</p><h1 className="mt-5 text-4xl font-extrabold tracking-tight text-neutral-950 sm:text-6xl">Looks like this page moved.</h1><p className="mt-5 leading-7 text-neutral-600">The link may be outdated. Head back to AssembleBrand and find what you need.</p><Link href="/" className="mt-8 inline-flex items-center gap-3 rounded-full bg-neutral-950 px-6 py-4 text-sm font-bold text-white hover:bg-[#80B832] hover:text-neutral-950"><ArrowLeft size={17}/> Back to Home</Link></div>
  </main>;
}
