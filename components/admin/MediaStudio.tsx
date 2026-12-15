"use client";

import { useRef, useState } from "react";
import { CheckCircle2, ImagePlus, Loader2, Trash2, Video, Eye, EyeOff } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type MediaItem = {
  id: string;
  title: string;
  category: "Name Rope" | "Name Tape" | "Plain Tape";
  media_type: "image" | "video";
  storage_path: string;
  public_url: string;
  published: boolean;
  created_at: string;
};

const categories = ["Name Rope", "Name Tape", "Plain Tape"] as const;
const MAX_IMAGE = 8 * 1024 * 1024;
const MAX_VIDEO = 50 * 1024 * 1024;

export default function MediaStudio({ initialMedia }: { initialMedia: MediaItem[] }) {
  const [items, setItems] = useState(initialMedia);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>("Name Rope");
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  async function upload() {
    setError("");
    setMessage("");
    if (!file) { setError("Choose a photo or video first."); return; }
    const isImage = file.type.startsWith("image/");
    const allowed = ["image/jpeg","image/png","image/webp","image/avif","video/mp4","video/webm","video/quicktime"];
    if (!allowed.includes(file.type)) { setError("Use JPG, PNG, WebP, AVIF, MP4, WebM or MOV."); return; }
    if (isImage && file.size > MAX_IMAGE) { setError("Image must be 8 MB or smaller. Please resize it and try again."); return; }
    if (!isImage && file.size > MAX_VIDEO) { setError("Video must be 50 MB or smaller."); return; }

    const supabase = createClient();
    if (!supabase) { setError("Supabase is not configured. Check the website setup."); return; }

    setBusy(true);
    const extension = file.name.split(".").pop()?.toLowerCase() || (isImage ? "jpg" : "mp4");
    const path = `gallery/${Date.now()}-${Math.random().toString(36).slice(2,8)}.${extension}`;
    try {
      const { error: uploadError } = await supabase.storage.from("site-media").upload(path, file, {
        contentType: file.type,
        upsert: false,
      });
      if (uploadError) throw new Error(uploadError.message);

      const { data: publicData } = supabase.storage.from("site-media").getPublicUrl(path);
      const { data, error: insertError } = await supabase.from("site_media").insert({
        title: title.trim() || (isImage ? "Textile product photo" : "Manufacturing video"),
        category,
        media_type: isImage ? "image" : "video",
        storage_path: path,
        public_url: publicData.publicUrl,
        published: false,
      }).select("id,title,category,media_type,storage_path,public_url,published,created_at").single();

      if (insertError) {
        await supabase.storage.from("site-media").remove([path]);
        throw new Error(insertError.message);
      }
      setItems((current) => [data as MediaItem, ...current]);
      setFile(null);
      setTitle("");
      if (fileRef.current) fileRef.current.value = "";
      setMessage("Upload complete. It is saved as a draft; publish it when you are ready.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function togglePublished(item: MediaItem) {
    const supabase = createClient();
    if (!supabase) return;
    setError(""); setMessage("");
    const { error: updateError } = await supabase.from("site_media").update({ published: !item.published }).eq("id", item.id);
    if (updateError) { setError(updateError.message); return; }
    setItems((current) => current.map((x) => x.id === item.id ? { ...x, published: !x.published } : x));
  }

  async function removeItem(item: MediaItem) {
    if (!window.confirm("Delete this media file permanently?")) return;
    const supabase = createClient();
    if (!supabase) return;
    setError(""); setMessage("");
    const { error: storageError } = await supabase.storage.from("site-media").remove([item.storage_path]);
    if (storageError) { setError(storageError.message); return; }
    const { error: rowError } = await supabase.from("site_media").delete().eq("id", item.id);
    if (rowError) { setError(rowError.message); return; }
    setItems((current) => current.filter((x) => x.id !== item.id));
  }

  return (
    <div>
      <div className="bg-white rounded-2xl border border-black/5 p-6">
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-full bg-[#f0ebe3] text-[#a35c42] grid place-items-center"><ImagePlus size={21}/></span>
          <div><h2 className="font-serif text-2xl">Upload your own media</h2><p className="text-sm text-stone-500 mt-1">Photos and short manufacturing videos for your three tape categories.</p></div>
        </div>
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div>
            <label className="block text-sm font-semibold mb-2" htmlFor="media-title">Title (optional)</label>
            <input id="media-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Name Tape weaving process" className="w-full border rounded-xl px-4 py-3"/>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2" htmlFor="media-category">Product category</label>
            <select id="media-category" value={category} onChange={(e) => setCategory(e.target.value as typeof category)} className="w-full border rounded-xl px-4 py-3 bg-white">
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div className="mt-4 rounded-xl border-2 border-dashed border-stone-300 p-5">
          <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/avif,video/mp4,video/webm,video/quicktime" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="block w-full text-sm"/>
          <p className="text-xs text-stone-500 mt-3">Images: JPG, PNG, WebP or AVIF (max 8 MB). Videos: MP4, WebM or MOV (max 50 MB).</p>
          {file && <p className="text-sm mt-2 font-medium">{file.name} · {(file.size / (1024 * 1024)).toFixed(1)} MB</p>}
        </div>
        <button type="button" onClick={upload} disabled={busy || !file} className="mt-4 rounded-xl bg-[#a35c42] text-white px-6 py-3 font-semibold flex items-center gap-2 disabled:opacity-50">
          {busy ? <Loader2 size={17} className="animate-spin"/> : <ImagePlus size={17}/>} {busy ? "Uploading…" : "Upload media"}
        </button>
        {message && <p className="mt-4 text-sm text-green-800 flex items-center gap-2"><CheckCircle2 size={16}/>{message}</p>}
        {error && <p className="mt-4 text-sm text-red-700">{error}</p>}
      </div>

      <div className="mt-8 flex items-end justify-between gap-4"><div><h2 className="font-serif text-2xl">Media library</h2><p className="text-sm text-stone-500 mt-1">{items.length} file{items.length === 1 ? "" : "s"} · Drafts stay hidden from visitors.</p></div></div>
      {items.length === 0 ? (
        <div className="mt-4 bg-white rounded-2xl p-10 text-center text-sm text-stone-500">No media uploaded yet. Your first upload will appear here.</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">
          {items.map((item) => <article key={item.id} className="bg-white rounded-2xl overflow-hidden border border-black/5">
            <div className="aspect-video bg-stone-100">
              {item.media_type === "video" ? <video src={item.public_url} controls playsInline className="w-full h-full object-cover"/> : <img src={item.public_url} alt={item.title} className="w-full h-full object-cover"/>}
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between gap-2"><span className="text-[10px] uppercase tracking-wider text-[#a35c42]">{item.category}</span><span className={item.published ? "text-xs text-green-700" : "text-xs text-amber-700"}>{item.published ? "Published" : "Draft"}</span></div>
              <h3 className="font-semibold mt-2">{item.title}</h3>
              <div className="flex gap-2 mt-4">
                <button type="button" onClick={() => void togglePublished(item)} className="flex-1 border rounded-lg py-2 text-xs font-semibold flex justify-center items-center gap-1">{item.published ? <EyeOff size={14}/> : <Eye size={14}/>} {item.published ? "Unpublish" : "Publish"}</button>
                <button type="button" onClick={() => void removeItem(item)} className="border border-red-200 text-red-700 rounded-lg px-3 py-2"><Trash2 size={14}/></button>
              </div>
            </div>
          </article>)}
        </div>
      )}
    </div>
  );
}
