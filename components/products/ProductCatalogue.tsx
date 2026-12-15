"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, SlidersHorizontal } from "lucide-react";
import type { Product } from "@/lib/types";

const categories = ["All tapes", "Name Rope", "Name Tape", "Plain Tape"] as const;
type Category = (typeof categories)[number];

function getTapeCategory(product: Product): Exclude<Category, "All tapes"> | null {
  const name = product.name.toLowerCase();
  if (name.includes("plain")) return "Plain Tape";
  if (name.includes("rope")) return "Name Rope";
  if (name.includes("name tape") || name.includes("tape")) return "Name Tape";

  const category = product.category.toLowerCase().trim();
  if (category === "plain tape") return "Plain Tape";
  if (category === "name rope") return "Name Rope";
  if (category === "name tape") return "Name Tape";
  return null;
}

export default function ProductCatalogue({ products }: { products: Product[] }) {
  const [category, setCategory] = useState<Category>("All tapes");
  const [query, setQuery] = useState("");
  const visible = useMemo(() => products.filter((product) => {
    const tapeCategory = getTapeCategory(product);
    const matchesCategory = category === "All tapes" || tapeCategory === category;
    const term = query.trim().toLowerCase();
    const matchesSearch = !term || [product.name, product.description, product.category].join(" ").toLowerCase().includes(term);
    return tapeCategory !== null && matchesCategory && matchesSearch;
  }), [products, category, query]);

  return (
    <section className="catalogue-content">
      <div className="catalogue-toolbar">
        <div className="catalogue-tabs" role="group" aria-label="Filter products by category">
          {categories.map((item) => <button key={item} type="button" onClick={() => setCategory(item)} className={category === item ? "active" : ""}>{item}</button>)}
        </div>
        <label className="catalogue-search"><Search size={17}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tape products…" aria-label="Search tape products"/></label>
      </div>
      <div className="catalogue-result-line"><span>{visible.length} product{visible.length === 1 ? "" : "s"}</span><span><SlidersHorizontal size={13}/> {category}</span></div>
      {visible.length ? <div className="catalogue-grid">
        {visible.map((product) => <Link href={`/products/${product.slug}`} className="catalogue-card" key={product.id}>
          <div className="catalogue-card-image">
            {product.imageUrl ? <img src={product.imageUrl} alt={product.name}/> : <div className="catalogue-no-image">GDT <small>TEXTILE TAPES</small></div>}
            <span>{getTapeCategory(product)}</span><b><ArrowUpRight size={19}/></b>
          </div>
          <div className="catalogue-card-info"><div><small>{product.category}</small><h2>{product.name}</h2><p>{product.description || "Contact us for product specifications and availability."}</p></div><strong>{product.price} <small>{product.unit}</small><small className="block mt-2 font-normal text-[#8a8178]">{({in_stock:"In stock",out_of_stock:"Out of stock",made_to_order:"Made to order",ask:"Ask availability"} as const)[product.availabilityStatus]}</small></strong></div>
        </Link>)}
      </div> : <div className="catalogue-empty"><span>GDT</span><h2>{products.length ? "No matching tape products" : "Our catalogue is being prepared."}</h2><p>{products.length ? "Try another category or search term." : "Please contact us for Name Rope, Name Tape and Plain Tape availability. Product listings will appear here once added through the admin panel."}</p><a href="https://wa.me/918610732094" className="catalogue-enquire">Enquire about tapes ↗</a></div>}
    </section>
  );
}
