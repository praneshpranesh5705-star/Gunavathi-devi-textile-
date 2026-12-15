import Link from "next/link";
import { ArrowRight, ArrowUpRight, Menu, Phone, Sparkles, Truck, ShieldCheck, Heart, Instagram } from "lucide-react";

const collections = [
  { name: "Elegant Sarees", detail: "Timeless drapes for every celebration", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85", tag: "HERITAGE" },
  { name: "Everyday Essentials", detail: "Comfort woven into every thread", image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=900&q=85", tag: "EVERYDAY" },
  { name: "Fabric & Dress Materials", detail: "Find the perfect fabric for your style", image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=900&q=85", tag: "MAKE IT YOURS" },
];

export default function HomePage() {
  return (
    <main className="site-shell">
      <div className="announcement">A little tradition. A lot of love. &nbsp;·&nbsp; Welcome to Gunavathi Devi Textiles</div>
      <header className="site-header">
        <Link href="/" className="brand" aria-label="Gunavathi Devi Textiles home">
          <span className="brand-mark">G<span>✳</span></span>
          <span className="brand-copy"><strong>GUNAVATHI DEVI</strong><small>TEXTILES · SINCE GENERATIONS</small></span>
        </Link>
        <nav className="desktop-nav">
          <Link href="/">Home</Link><Link href="/products">Shop collections</Link><a href="#story">Our story</a><a href="#visit">Contact</a>
        </nav>
        <div className="header-actions"><Link href="/products" className="header-cta">Explore products <ArrowUpRight size={15}/></Link><button className="mobile-menu" aria-label="Menu"><Menu/></button></div>
      </header>

      <section className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="eyebrow light"><span/> THE ART OF EVERYDAY ELEGANCE</div>
          <h1>Threads of<br/><em>tradition,</em><br/>woven for you.</h1>
          <p>Discover beautiful textiles chosen with care — where timeless craftsmanship meets the way you live today.</p>
          <div className="hero-buttons"><Link href="/products" className="button button-light">Explore the collection <ArrowRight size={17}/></Link><a href="#story" className="text-link light-link">Our story <span>↗</span></a></div>
        </div>
        <div className="hero-note"><span>01 / 03</span><i/> A LEGACY IN EVERY THREAD</div>
        <div className="hero-stamp"><span>MADE</span><strong>WITH<br/>CARE</strong><span>ALWAYS</span></div>
      </section>

      <section className="intro-strip">
        <div><span className="eyebrow">A WARM WELCOME</span><h2>Good fabric.<br/><em>Good feeling.</em></h2></div>
        <p>At Gunavathi Devi Textiles, we believe the right fabric makes every moment feel special. Explore our carefully selected range and find something that feels just right for you.</p>
        <Link href="/products" className="round-link" aria-label="View products"><ArrowUpRight/></Link>
      </section>

      <section className="collections section-pad" id="collections">
        <div className="section-heading"><div><span className="eyebrow">CURATED FOR YOU</span><h2>Find your <em>favourite.</em></h2></div><Link href="/products" className="under-link">View all products <ArrowUpRight size={16}/></Link></div>
        <div className="collection-grid">
          {collections.map((item, i) => <Link href="/products" className="collection-card" key={item.name}>
            <div className="collection-photo" style={{backgroundImage:`url("${item.image}")`}}><span className="photo-tag">{item.tag}</span><span className="photo-arrow"><ArrowUpRight/></span></div>
            <div className="collection-meta"><div><h3>{item.name}</h3><p>{item.detail}</p></div><span>0{i+1}</span></div>
          </Link>)}
        </div>
      </section>

      <section className="story-band" id="story">
        <div className="story-image"/>
        <div className="story-copy"><span className="eyebrow light">MORE THAN JUST TEXTILES</span><h2>Woven with<br/><em>care. Chosen</em><br/>with love.</h2><p>Every texture tells a story. Every colour carries a feeling. We bring together pieces that celebrate the beauty of textiles and the people who make them part of everyday life.</p><Link href="/products" className="button button-outline">Discover our collection <ArrowRight size={16}/></Link></div>
      </section>

      <section className="promise-row section-pad">
        <div><span className="promise-icon"><Heart/></span><h3>Selected with care</h3><p>Thoughtful picks for quality and style.</p></div>
        <div><span className="promise-icon"><ShieldCheck/></span><h3>Personal attention</h3><p>Friendly help when choosing your fabric.</p></div>
        <div><span className="promise-icon"><Truck/></span><h3>Easy enquiries</h3><p>Connect with us for product and order details.</p></div>
      </section>

      <section className="visit section-pad" id="visit"><div><span className="eyebrow">LET'S CONNECT</span><h2>Something caught<br/><em>your eye?</em></h2><p>We would love to help you find the right one. Get in touch for product details, availability and orders.</p></div><div className="visit-actions"><Link href="/products" className="button button-dark">Browse products <ArrowRight size={17}/></Link><a href="https://wa.me/" className="button button-whatsapp"><Phone size={16}/> WhatsApp enquiry</a><small>Update this WhatsApp link with your business number before launch.</small></div></section>

      <footer className="footer"><Link href="/" className="brand footer-brand"><span className="brand-mark">G<span>✳</span></span><span className="brand-copy"><strong>GUNAVATHI DEVI</strong><small>TEXTILES</small></span></Link><p>Beautiful textiles. Thoughtfully chosen.</p><div><Link href="/products">Products</Link><a href="#story">Our story</a><a href="#visit">Contact</a><Link href="/admin">Admin</Link></div><small>© {new Date().getFullYear()} Gunavathi Devi Textiles. All rights reserved.</small></footer>
    </main>
  );
}
