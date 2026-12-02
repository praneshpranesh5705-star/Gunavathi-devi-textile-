import { ArrowUpRight, Bot, ChartNoAxesCombined, Layers3, ScanSearch, Sparkles } from "lucide-react";
import { whatsappLink } from "@/lib/types";

const capabilities = [
  { number: "01", icon: ScanSearch, eyebrow: "QUALITY INTELLIGENCE", title: "AI-assisted fabric inspection", description: "A planned image-inspection workflow to help review fabric photos, flag visible issues and prepare a quality note for human verification.", status: "Pilot development" },
  { number: "02", icon: Layers3, eyebrow: "JACQUARD WORKFLOW", title: "Digital pattern studio", description: "A dedicated workspace for preparing textile artwork, configuring weave grids and organising design files for compatible loom workflows.", status: "In the roadmap" },
  { number: "03", icon: ChartNoAxesCombined, eyebrow: "FACTORY OPERATIONS", title: "Production insights", description: "A future-ready dashboard for recording output, tracking quality observations and understanding production trends over time.", status: "In the roadmap" },
];

export default function TechnologyShowcase() {
  return (
    <section id="technology" className="relative overflow-hidden bg-[#241018] text-white">
      <div className="absolute -top-40 right-[-8rem] h-96 w-96 rounded-full bg-[#a87937]/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-end">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d9b777]/30 bg-white/5 px-4 py-2 text-[11px] font-bold tracking-[.2em] text-[#e6c98f]">
              <Sparkles size={14} /> THE NEXT CHAPTER
            </div>
            <p className="text-xs font-bold uppercase tracking-[.25em] text-[#d9b777]">Craft meets intelligent technology</p>
            <h2 className="mt-4 max-w-xl font-serif text-4xl leading-tight md:text-5xl">
              Beyond textiles.<span className="block text-[#d9b777]">Towards smarter making.</span>
            </h2>
            <p className="mt-6 max-w-lg leading-8 text-white/75">
              We are building practical digital tools around textile quality, design preparation and production visibility — with people remaining in control of every important decision.
            </p>
            <a href={whatsappLink("your textile technology requirements")} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#d9b777] px-6 py-3.5 font-bold text-[#241018] transition hover:-translate-y-0.5 hover:bg-[#eddaaF]">
              Discuss a requirement <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {capabilities.map((item, index) => {
              const Icon = item.icon;
              const layoutClass = index === 0 ? "sm:col-span-2" : "";
              return (
                <article key={item.number} className={"group rounded-3xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#d9b777]/40 hover:bg-white/[0.075] " + layoutClass}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl border border-[#d9b777]/25 bg-[#d9b777]/10 text-[#e6c98f]"><Icon size={22} strokeWidth={1.7} /></div>
                    <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] font-semibold tracking-wide text-white/60">{item.status}</span>
                  </div>
                  <p className="mt-6 text-[10px] font-bold tracking-[.2em] text-[#d9b777]">{item.eyebrow}</p>
                  <h3 className="mt-2 font-serif text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/70">{item.description}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/45">
                    <span>GUNAVATHI TEX / {item.number}</span><Bot size={15} className="text-[#d9b777]/70" />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
        <p className="mt-8 max-w-3xl text-xs leading-6 text-white/45">
          Development note: AI inspection and analytics will be enabled only after textile-specific data and model behaviour are validated. Any automated finding will remain a decision-support signal, not a substitute for a trained quality inspector.
        </p>
      </div>
    </section>
  );
}
