import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";
import type { SearchResponse } from "@/lib/types/search";
import type { AiVerbosity } from "@/lib/settings-context";
import {
  buildSearchContext,
  buildSummarizerPrompt,
  getSummarizerSystemPrompt,
} from "@/lib/ai/context";

const genai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { query, searchResults, verbosity = "balanced" } = body as {
      query: string;
      searchResults: SearchResponse;
      verbosity?: AiVerbosity;
    };

    if (!query || !searchResults) {
      return NextResponse.json(
        { error: "Query and searchResults are required" },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "Gemini API key not configured" },
        { status: 500 }
      );
    }

    // Build context from search results
    const { context, sources } = buildSearchContext(query, searchResults);

    // Get system prompt based on verbosity setting
    const systemPrompt = getSummarizerSystemPrompt(verbosity);

    // Create streaming response
    const response = await genai.models.generateContentStream({
      model: "gemini-3-flash-preview",
      contents: buildSummarizerPrompt(context),
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.3,
      },
    });

    // Create a readable stream for the response
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of response) {
            const text = chunk.text;
            if (text) {
              controller.enqueue(encoder.encode(text));
            }
          }
          controller.close();
        } catch (error) {
          controller.error(error);
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
        // Base64 encode to handle unicode characters in titles
        "X-Sources": Buffer.from(JSON.stringify(sources)).toString("base64"),
      },
    });
  } catch (error) {
    console.error("AI summarization error:", error);
    return NextResponse.json(
      { error: "Failed to generate summary" },
      { status: 500 }
    );
  }
}
