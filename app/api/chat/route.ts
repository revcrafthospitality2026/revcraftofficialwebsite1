import { NextRequest, NextResponse } from "next/server";
import { buildSystemPrompt } from "@/lib/knowledge";

export const runtime = "nodejs";

type ChatMessage = { role: "user" | "assistant"; content: string };

export async function POST(req: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    // Not configured — the client is expected to fall back to the local
    // knowledge engine in this case. This is not treated as a hard error.
    return NextResponse.json(
      { configured: false, error: "AI backend not configured" },
      { status: 501 }
    );
  }

  try {
    const body = await req.json();
    const messages: ChatMessage[] = Array.isArray(body?.messages) ? body.messages : [];

    if (messages.length === 0) {
      return NextResponse.json({ error: "No messages provided" }, { status: 400 });
    }

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-5",
        max_tokens: 400,
        system: buildSystemPrompt(),
        messages: messages.map((m) => ({ role: m.role, content: m.content })),
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        { configured: true, error: `Upstream error (${response.status})` },
        { status: 502 }
      );
    }

    const data = await response.json();
    const text = Array.isArray(data?.content)
      ? data.content
          .filter((block: { type: string }) => block.type === "text")
          .map((block: { text: string }) => block.text)
          .join("\n")
      : "";

    if (!text) {
      return NextResponse.json(
        { configured: true, error: "Empty response from model" },
        { status: 502 }
      );
    }

    return NextResponse.json({ configured: true, reply: text });
  } catch {
    return NextResponse.json(
      { configured: true, error: "Chat request failed" },
      { status: 500 }
    );
  }
}
