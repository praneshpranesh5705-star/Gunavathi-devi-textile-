"use client";

import { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";

export default function WelcomeGate({ children }: { children: React.ReactNode }) {
  const [entered, setEntered] = useState(false);

  if (entered) return <>{children}</>;

  return (
    <main className="gdt-welcome-screen">
      <div className="gdt-welcome-glow" />
      <div className="gdt-welcome-content">
        <div className="gdt-welcome-mark">G<span>✳</span></div>
        <span className="gdt-welcome-eyebrow"><Sparkles size={14} /> WOVEN WITH CARE</span>
        <h1>GUNAVATHI DEVI</h1>
        <h2>TEXTILES</h2>
        <div className="gdt-welcome-rule"><span /></div>
        <p>NAME ROPE <i>·</i> NAME TAPE <i>·</i> PLAIN TAPE</p>
        <button type="button" className="gdt-welcome-enter" onClick={() => setEntered(true)}>
          ENTER WEBSITE <ArrowRight size={17} />
        </button>
        <small>WELCOME TO OUR TEXTILE WORLD</small>
      </div>
      <div className="gdt-welcome-corner gdt-welcome-top">GDT / EST. WITH CARE</div>
      <div className="gdt-welcome-corner gdt-welcome-bottom">TEXTILE TAPES &amp; WOVEN PRODUCTS</div>
    </main>
  );
}
