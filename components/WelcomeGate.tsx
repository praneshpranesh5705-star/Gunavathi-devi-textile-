"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

export default function WelcomeGate({ children }: { children: React.ReactNode }) {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setEntered(true), 5600);
    return () => window.clearTimeout(timer);
  }, []);

  if (entered) return <>{children}</>;

  return (
    <main className="gdt-welcome-screen gdt-welcome-animate" aria-label="Welcome to Gunavathi Devi Textiles">
      <div className="gdt-welcome-glow" />
      <div className="gdt-welcome-content">
        <div className="gdt-welcome-mark">G<span>✳</span></div>
        <span className="gdt-welcome-eyebrow"><Sparkles size={14} /> WOVEN WITH CARE</span>
        <h1 className="gdt-welcome-name">GUNAVATHI DEVI</h1>
        <h2 className="gdt-welcome-textiles">TEXTILES</h2>
        <div className="gdt-welcome-rule"><span /></div>
        <p className="gdt-welcome-products">NAME ROPE <i>·</i> NAME TAPE <i>·</i> PLAIN TAPE</p>
        <small className="gdt-welcome-tagline">WELCOME TO OUR TEXTILE WORLD</small>
      </div>
      <div className="gdt-welcome-corner gdt-welcome-top">GDT / EST. WITH CARE</div>
      <div className="gdt-welcome-corner gdt-welcome-bottom">TEXTILE TAPES &amp; WOVEN PRODUCTS</div>
    </main>
  );
}
