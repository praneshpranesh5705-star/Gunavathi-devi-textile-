import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Layers3 } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import ProductCatalogue from "@/components/products/ProductCatalogue";
import SetupNotice from "@/components/SetupNotice";
import { listPublishedProducts } from "@/lib/products";
import { isSupabaseConfigured } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Tape Products",
  description: "Browse Name Rope, Name Tape and Plain Tape from Gunavathi Devi Textiles.",
};
export const revalidate = 60;

export default async function ProductsPage() {
  if (!isSupabaseConfigured()) return <main className="min-h-screen bg-cream"><SiteHeader /><SetupNotice /></main>;
  const products = await listPublishedProducts();
  return (
    <main className="min-h-screen bg-[#fbfaf7]">
      <SiteHeader />
      <section className="catalogue-hero">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-24">
          <Link href="/" className="catalogue-back"><ArrowLeft size={15}/> Back to home</Link>
          <span className="catalogue-kicker"><i/> GUNAVATHI DEVI TEXTILES</span>
          <h1>Our tape <em>collection.</em></h1>
          <p>Explore Name Rope, Name Tape and Plain Tape. Select a product to view its details or contact us about your requirements.</p>
          <div className="catalogue-categories"><span><Layers3 size={15}/> NAME ROPE</span><span>NAME TAPE</span><span>PLAIN TAPE</span></div>
        </div>
      </section>
      <ProductCatalogue products={products} />
      <footer className="catalogue-footer"><span>© {new Date().getFullYear()} Gunavathi Devi Textiles</span><span>Name Rope · Name Tape · Plain Tape</span><Link href="/#contact">Contact us ↗</Link></footer>
    </main>
  );
}
