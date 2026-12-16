"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Sparkles, LoaderCircle, ExternalLink } from "lucide-react";

type Message = { role: "user" | "model"; text: string };

const starters = [
  "I need Name Tape",
  "Show me Name Rope options",
  "I want to enquire about bulk orders",
];

export default function GunavathiChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "model", text: "Hello! I'm Gunavathi AI. I can help you with Name Rope, Name Tape and Plain Tape. What are you looking for today?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading, open]);

  async function sendMessage(event?: FormEvent, preset?: string) {
    event?.preventDefault();
    const text = (preset ?? input).trim();
    if (!text || loading) return;

    const next: Message[] = [...messages, { role: "user", text }];
    setMessages(next);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-12) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "The assistant is unavailable.");
      setMessages((current) => [...current, { role: "model", text: data.reply }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const whatsappText = encodeURIComponent("Hello Gunavathi Tex, I need help with a tape product enquiry.");
  const whatsappUrl = `https://wa.me/918610732094?text=${whatsappText}`;

  return (
    <div className="gdt-chat-root">
      {open && (
        <section className="gdt-chat-panel" aria-label="Gunavathi AI chat">
          <header className="gdt-chat-head">
            <span className="gdt-chat-avatar"><Sparkles size={18}/></span>
            <div><strong>Gunavathi AI</strong><small>Product assistant · Online</small></div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat"><X size={20}/></button>
          </header>
          <div className="gdt-chat-messages" aria-live="polite">
            <div className="gdt-chat-day">HOW CAN WE HELP?</div>
            {messages.map((message, index) => (
              <div className={`gdt-chat-row ${message.role === "user" ? "is-user" : "is-bot"}`} key={index}>
                <p>{message.text}</p>
              </div>
            ))}
            {loading && <div className="gdt-chat-row is-bot"><p className="gdt-chat-thinking"><LoaderCircle size={15}/> Thinking…</p></div>}
            {error && <div className="gdt-chat-error">{error}</div>}
            {messages.length === 1 && !loading && (
              <div className="gdt-chat-starters">
                {starters.map((starter) => <button type="button" key={starter} onClick={() => sendMessage(undefined, starter)}>{starter}</button>)}
              </div>
            )}
            <div ref={endRef}/>
          </div>
          <a className="gdt-chat-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">
            <MessageCircle size={15}/> Talk to our team on WhatsApp <ExternalLink size={13}/>
          </a>
          <form className="gdt-chat-form" onSubmit={(event) => sendMessage(event)}>
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about our tape products…" maxLength={1200} aria-label="Your message"/>
            <button type="submit" disabled={!input.trim() || loading} aria-label="Send message"><Send size={17}/></button>
          </form>
          <div className="gdt-chat-disclaimer">AI responses may need confirmation from our team.</div>
        </section>
      )}
      <button className="gdt-chat-launcher" type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close Gunavathi AI" : "Chat with Gunavathi AI"}>
        {open ? <X size={23}/> : <><MessageCircle size={21}/><span>Ask Gunavathi AI</span></>}
      </button>
    </div>
  );
}
