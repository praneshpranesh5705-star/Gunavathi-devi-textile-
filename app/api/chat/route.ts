import { NextRequest, NextResponse } from "next/server";
import { listPublishedProducts } from "@/lib/products";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ChatMessage = { role: "user" | "model"; text: string };

export async function POST(request: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "The AI assistant is not configured yet. Please contact the website team on WhatsApp." },
      { status: 503 },
    );
  }

  let body: { messages?: ChatMessage[] };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please send a valid message." }, { status: 400 });
  }

  const messages = Array.isArray(body.messages) ? body.messages : [];
  const validMessages = messages
    .filter((message): message is ChatMessage =>
      Boolean(message) &&
      (message.role === "user" || message.role === "model") &&
      typeof message.text === "string" &&
      message.text.trim().length > 0 &&
      message.text.length <= 1200,
    )
    .slice(-12);

  if (!validMessages.length || validMessages[validMessages.length - 1].role !== "user") {
    return NextResponse.json({ error: "Please type a message first." }, { status: 400 });
  }

  try {
    const products = await listPublishedProducts();
    const catalogue = products.map((product) => ({
      name: product.name,
      category: product.category,
      description: product.description,
      price: product.price,
      unit: product.unit,
      width: product.width,
      length: product.length,
      color: product.color,
      minimumOrder: product.minimumOrder,
      availability: product.availabilityStatus,
    }));

    const systemInstruction = `You are Gunavathi AI, the helpful sales assistant for Gunavathi Devi Textiles in India.
Only help with these product categories: Name Rope, Name Tape, and Plain Tape.
Use the live published catalogue data below as the source of truth. Never invent prices, stock, sizes, colours, delivery dates, or specifications. If a detail is missing or marked ask, say the team must confirm it.
Be friendly, concise, and clear. Ask one useful follow-up question at a time when a customer's requirement is unclear. Help customers identify a product and prepare an enquiry.
For a quote or custom order, collect product type, required text/design (if applicable), width, colour, quantity/rolls, and delivery location as relevant. Do not claim an order is placed or payment is taken.
If the user wants a human, pricing confirmation, bulk order, or custom specification, invite them to contact the team on WhatsApp: +91 86107 32094. Do not claim you sent a WhatsApp message.
Do not discuss unrelated product categories such as sarees or garments.
Published product catalogue (JSON):
${JSON.stringify(catalogue)}`;

    const requestBody = JSON.stringify({
      systemInstruction: { parts: [{ text: systemInstruction }] },
      contents: validMessages.map((message) => ({
        role: message.role,
        parts: [{ text: message.text }],
      })),
      generationConfig: { maxOutputTokens: 500 },
    });

    const callGemini = (model: string) =>
      fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: requestBody,
          signal: AbortSignal.timeout(25000),
        },
      );

    // If the primary Flash model is temporarily overloaded, try the lighter
    // supported Flash model once before returning an error to the customer.
    let response = await callGemini("gemini-3.8-flash");
    if (response.status === 503) {
      console.warn("[chat] Primary Gemini model is busy; trying fallback model.");
      response = await callGemini("gemini-3.5-flash-lite");
    }

    const result = await response.json();
    if (!response.ok) {
      console.error("[chat] Gemini request failed:", response.status, result?.error?.message);
      return NextResponse.json(
        { error: response.status === 429
          ? "The assistant is busy right now. Please try again shortly."
          : "The AI assistant could not respond. Please try again or contact us on WhatsApp." },
        { status: response.status === 429 ? 429 : 502 },
      );
    }

    const reply = result?.candidates?.[0]?.content?.parts
      ?.map((part: { text?: string }) => part.text || "")
      .join("")
      .trim();

    if (!reply) {
      return NextResponse.json({ error: "I couldn't prepare a reply. Please try again." }, { status: 502 });
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("[chat] Assistant request error:", error);
    return NextResponse.json(
      { error: "Connection problem. Please try again or contact us on WhatsApp." },
      { status: 500 },
    );
  }
}
