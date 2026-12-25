import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0d0e1a] text-white flex flex-col">
      <Navbar />
      <section className="flex-1 flex items-center justify-center px-6 pt-36 pb-24 text-center">
        <div className="max-w-xl">
          <span className="inline-flex px-4 py-1.5 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-300 text-xs font-black uppercase tracking-widest mb-5">
            404 · Page Not Found
          </span>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
            This Page Doesn&apos;t Exist.
          </h1>
          <p className="mt-4 text-slate-400">
            Jump back to our homepage, services, or live portfolio below.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="px-7 py-3.5 rounded-full bg-white text-slate-950 font-black text-sm hover:bg-purple-300 transition-colors">
              Back Home
            </Link>
            <Link href="/services" className="px-7 py-3.5 rounded-full border border-white/20 text-white font-bold text-sm hover:bg-white/10 transition-colors">
              Services
            </Link>
            <Link href="/work" className="px-7 py-3.5 rounded-full border border-white/20 text-white font-bold text-sm hover:bg-white/10 transition-colors">
              Work
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
