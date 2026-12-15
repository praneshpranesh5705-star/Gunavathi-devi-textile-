import { createPublicClient } from "@/lib/supabase/server";

export type SiteMedia = {
  id: string;
  title: string;
  category: "Name Rope" | "Name Tape" | "Plain Tape";
  media_type: "image" | "video";
  storage_path: string;
  public_url: string;
  published: boolean;
  created_at: string;
};

export async function listPublishedMedia(): Promise<SiteMedia[]> {
  const supabase = createPublicClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("site_media")
    .select("id,title,category,media_type,storage_path,public_url,published,created_at")
    .eq("published", true)
    .order("created_at", { ascending: false })
    .limit(18);

  if (error) {
    // A missing migration should not take down the public homepage.
    console.error("[media] listPublishedMedia failed:", error.message);
    return [];
  }

  return (data ?? []) as SiteMedia[];
}
