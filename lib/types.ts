// Shared types for the Gunavathi Devi Textiles tape catalogue.
export type Product = { id:string; name:string; slug:string; price:string; unit:string; description:string; imageUrl:string; category:string; sortOrder:number; published:boolean; createdAt:string; updatedAt:string };
export type ProductRow = { id:string; name:string; slug:string; price:string; unit:string; description:string; image_url:string; category:string; sort_order:number; published:boolean; created_at:string; updated_at:string };
export type ProductInput = { name:string; price:string; unit:string; description:string; imageUrl:string; category:string; published:boolean };
export type ActionState = { error?:string; success?:string };
export const CATEGORIES = ["Name Rope", "Name Tape", "Plain Tape"] as const;
export function toProduct(row:ProductRow):Product { return {id:row.id,name:row.name,slug:row.slug,price:row.price,unit:row.unit,description:row.description,imageUrl:row.image_url,category:row.category,sortOrder:row.sort_order,published:row.published,createdAt:row.created_at,updatedAt:row.updated_at}; }
export function slugify(value:string):string { return value.toLowerCase().trim().replace(/[^a-z0-9\s-]/g,"").replace(/\s+/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,""); }
export const WHATSAPP_NUMBER = "918610732094";
export function whatsappLink(product?:string):string { const text=product? `Hello Gunavathi Tex, I would like to enquire about ${product}.` : "Hello Gunavathi Tex, I would like to know about your name tape and name rope textiles."; return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`; }
