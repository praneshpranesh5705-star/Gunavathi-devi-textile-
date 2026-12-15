import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, LogOut } from "lucide-react";
import SetupNotice from "@/components/SetupNotice";
import MediaStudio from "@/components/admin/MediaStudio";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { signOutAction } from "@/app/admin/actions";

export const metadata: Metadata = {
  title: "Media Studio | Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  if (!isSupabaseConfigured()) {
    return <main className="min-h-screen bg-cream"><SetupNotice /></main>;
  }

  const supabase = await createClient();
  const { data: { user } } = (await supabase!.auth.getUser()) ?? { data: { user: null } };
  if (!user) redirect("/admin/login");

  const { data, error } = await supabase!
    .from("site_media")
    .select("id,title,category,media_type,storage_path,public_url,published,created_at")
    .order("created_at", { ascending: false });

  return (
    <main className="min-h-screen bg-cream">
      <header className="bg-deep text-white">
        <div className="max-w-6xl mx-auto px-5 py-5 flex flex-wrap justify-between items-center gap-4">
          <div>
            <p className="text-gold text-xs tracking-[.2em] uppercase">Gunavathi Devi Textiles</p>
            <h1 className="font-serif text-2xl">Admin Media Studio</h1>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/admin" className="flex items-center gap-2 border border-white/20 rounded-full px-4 py-2 text-sm hover:bg-white/10"><ArrowLeft size={16}/> Admin panel</Link>
            <form action={signOutAction}><button type="submit" className="flex items-center gap-2 border border-white/20 rounded-full px-4 py-2 text-sm hover:bg-white/10"><LogOut size={16}/> Sign out</button></form>
          </div>
        </div>
      </header>
      <div className="max-w-6xl mx-auto px-5 py-9">
        {error ? (
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm text-amber-900">
            Media Studio database is not ready yet. Run <code>supabase/migrations/20261216000000_add_site_media_studio.sql</code> in the correct Supabase project, then refresh this page.
          </div>
        ) : (
          <MediaStudio initialMedia={data ?? []} />
        )}
      </div>
    </main>
  );
}
