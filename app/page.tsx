import Link from "next/link";
import { listPublishedMedia } from "@/lib/media";
import ScrollPlayVideo from "@/components/ScrollPlayVideo";
import { whatsappLink } from "@/lib/types";
import { ArrowRight, ArrowUpRight, Menu, MessageCircle, Ruler, Palette, PackageCheck, Layers3, Scissors, Sparkles } from "lucide-react";

const products = [
  {
    name: "Name Rope",
    subtitle: "Woven identity, made to order",
    detail: "For clear, consistent identification and textile finishing.",
    image: "https://s.alicdn.com/@sc04/kf/H402b83de291c4f98ba8b2f57638f36742/Dansky-High-Quality-Webbing-Custom-Jacquard-Recycled-Polyester-Nylon-Webbing-Strap-Tape.jpg",
    tag: "01 / CUSTOM WOVEN",
  },
  {
    name: "Name Tape",
    subtitle: "Names woven into every strip",
    detail: "Name and lettering options for uniforms, garments and labels.",
    image: "https://cashsnametapes.co.uk/cdn/shop/files/RIMG0355_1200x1200.jpg?v=1699526479",
    tag: "02 / PERSONALised",
  },
  {
    name: "Plain Tape",
    subtitle: "A clean, versatile textile essential",
    detail: "Simple tape options for a wide range of textile applications.",
    image: "https://absoluteindustrial.co.uk/cdn/shop/files/WEBCHW_V2_WHITE.jpg?v=1754664157&width=1600",
    tag: "03 / EVERYDAY BASIC",
  },
];

const features = [
  { icon: Ruler, title: "Width & size options", text: "Ask us about available widths, lengths and specifications." },
  { icon: Palette, title: "Colour choices", text: "Discuss suitable colour combinations and tape finishes." },
  { icon: Layers3, title: "Made for your requirement", text: "Share the product type and intended use with our team." },
  { icon: PackageCheck, title: "Bulk enquiries", text: "Contact us for roll quantities, availability and bulk orders." },
];

export default async function HomePage() {
  const media = await listPublishedMedia();
  return (
    <main className="tape-site">
      <div className="tape-topline">GUNAVATHI DEVI TEXTILES <span>·</span> NAME ROPE · NAME TAPE · PLAIN TAPE</div>
      <header className="tape-header">
        <Link href="/" className="tape-brand"><span className="tape-brand-icon">G<span>✳</span></span><span><strong>GUNAVATHI DEVI</strong><small>TEXTILE TAPES & WOVEN PRODUCTS</small></span></Link>
        <nav className="tape-nav"><a href="#products">Products</a><a href="#capabilities">Specifications</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
        <Link href="/products" className="tape-header-cta">Explore products <ArrowUpRight size={16}/></Link>
        <button className="tape-mobile-menu" aria-label="Menu"><Menu/></button>
      </header>

      <section className="tape-hero">
        <div className="tape-hero-photo"/>
        <div className="tape-hero-overlay"/>
        <div className="tape-hero-copy reveal">
          <span className="tape-kicker"><i/> TEXTILE TAPES, MADE WITH CARE</span>
          <h1>Every thread<br/>has a <em>purpose.</em></h1>
          <p>Explore our focused range of name rope, name tape and plain tape — textile essentials for manufacturers, businesses and everyday requirements.</p>
          <div className="tape-hero-actions"><a className="tape-btn tape-btn-light" href="#products">Explore our tapes <ArrowRight size={17}/></a><a className="tape-link-light" href="#about">Know about us ↗</a></div>
        </div>
        <div className="tape-hero-bottom"><span>WOVEN TEXTILE PRODUCTS</span><span>01 — 03</span></div>
      </section>

      <div className="tape-marquee" aria-label="Our products"><div>NAME ROPE <b>✳</b> NAME TAPE <b>✳</b> PLAIN TAPE <b>✳</b> TEXTILE TAPES <b>✳</b> NAME ROPE <b>✳</b> NAME TAPE <b>✳</b> PLAIN TAPE <b>✳</b></div></div>

      <section className="tape-intro reveal" id="about">
        <div><span className="tape-kicker dark-kicker">OUR PRODUCT FOCUS</span><h2>Specialists in<br/><em>textile tapes.</em></h2></div>
        <p>We keep our range focused on the products we make and supply: name rope, name tape and plain tape. Browse the categories below and contact us to discuss the exact specification you need.</p>
        <span className="tape-intro-mark">GDT<br/><small>TEXTILES</small></span>
      </section>

      <section className="tape-products" id="products">
        <div className="tape-section-head reveal"><div><span className="tape-kicker dark-kicker">THE COLLECTION</span><h2>Three products.<br/><em>Many possibilities.</em></h2></div><p>Choose a product to explore. For pricing, stock and custom requirements, send us an enquiry.</p></div>
        <div className="tape-product-grid">
          {products.map((p, i) => <Link href="/products" className="tape-product-card reveal" key={p.name}>
            <div className="tape-product-image" style={{ backgroundImage: `url("${p.image}")` }}><span>{p.tag}</span><b><ArrowUpRight/></b></div>
            <div className="tape-product-info"><div><h3>{p.name}</h3><strong>{p.subtitle}</strong><p>{p.detail}</p></div><span className="tape-product-number">0{i+1}</span></div>
          </Link>)}
        </div>
      </section>

      <section className="tape-detail-band">
        <div className="tape-detail-image reveal"><div className="tape-detail-label">TEXTURE<br/><em>MATTERS.</em></div></div>
        <div className="tape-detail-copy reveal"><span className="tape-kicker">A CLOSER LOOK</span><h2>Made to meet<br/><em>your requirement.</em></h2><p>Different applications call for different tape widths, colours, textures and roll lengths. Tell us what you are looking for and our team can help you check the available options.</p><a href="#contact" className="tape-btn tape-btn-outline">Discuss your requirement <ArrowRight size={16}/></a></div>
      </section>

      <section className="tape-media-showcase" id="media">
        <div className="tape-section-head reveal"><div><span className="tape-kicker dark-kicker">FROM OUR WORKSPACE</span><h2>Real products.<br/><em>Real process.</em></h2></div><p>Browse photos and videos shared by Gunavathi Devi Textiles. New media is added by our team.</p></div>
        {media.length > 0 ? (
          <div className="tape-media-grid">
            {media.map((item) => <article className="tape-media-card reveal" key={item.id}>
              <div className="tape-media-frame">
                {item.media_type === "video" ? <ScrollPlayVideo src={item.public_url} title={item.title || item.category}/> : <img src={item.public_url} alt={item.title || item.category} loading="lazy"/>}
              </div>
              <div className="tape-media-caption"><span>{item.category}</span><strong>{item.title}</strong></div>
            </article>)}
          </div>
        ) : (
          <div className="tape-media-empty"><span>GDT / MEDIA</span><p>Our product and manufacturing photos will appear here soon.</p></div>
        )}
      </section>

      <section className="tape-capabilities" id="capabilities">
        <div className="tape-section-head reveal"><div><span className="tape-kicker dark-kicker">WHAT YOU CAN ENQUIRE ABOUT</span><h2>Details that make<br/><em>the difference.</em></h2></div><p>Product specifications and availability can be confirmed directly with our team.</p></div>
        <div className="tape-feature-grid">{features.map(({icon:Icon,title,text},i)=><div className="tape-feature reveal" key={title}><span className="tape-feature-icon"><Icon/></span><small>0{i+1}</small><h3>{title}</h3><p>{text}</p></div>)}</div>
      </section>

      <section className="tape-cta" id="contact"><div className="reveal"><span className="tape-kicker">LET'S TALK TAPES</span><h2>Have a product<br/><em>requirement?</em></h2><p>Tell us which tape you need, the quantity and any preferred specifications. We’ll help you with the next step.</p></div><div className="tape-cta-actions reveal"><Link href="/products" className="tape-btn tape-btn-light">View product catalogue <ArrowRight size={17}/></Link><a href={whatsappLink()} target="_blank" rel="noreferrer" className="tape-btn tape-btn-outline"><MessageCircle size={17}/> WhatsApp enquiry</a></div></section>

      <footer className="tape-footer"><Link href="/" className="tape-brand footer-tape-brand"><span className="tape-brand-icon">G<span>✳</span></span><span><strong>GUNAVATHI DEVI</strong><small>TEXTILE TAPES & WOVEN PRODUCTS</small></span></Link><p>Name Rope&nbsp; · &nbsp;Name Tape&nbsp; · &nbsp;Plain Tape</p><div><a href="#products">Products</a><a href="#about">About</a><a href="#contact">Contact</a><Link href="/admin">Admin</Link></div><small>© {new Date().getFullYear()} Gunavathi Devi Textiles. All rights reserved.</small></footer>
    </main>
  );
}
