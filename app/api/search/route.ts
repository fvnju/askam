import { NextRequest, NextResponse } from "next/server";
import type { SearchResponse } from "@/lib/types/search";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get("q");

  if (!query) {
    return NextResponse.json(
      { error: "Query parameter 'q' is required" },
      { status: 400 }
    );
  }

  const apiKey = process.env.SERPER_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "Search API key not configured" },
      { status: 500 }
    );
  }

  try {
    const response = await fetch("https://google.serper.dev/search", {
      method: "POST",
      headers: {
        "X-API-KEY": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        q: query,
        gl: searchParams.get("gl") || "ng",
        hl: searchParams.get("hl") || "en",
        autocorrect: true,
        page: parseInt(searchParams.get("page") || "1"),
        type: "search",
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Serper API error:", response.status, errorText);
      throw new Error(`Search API error: ${response.status}`);
    }

    const data: SearchResponse = await response.json();

    return NextResponse.json(data);
  } catch (error) {
    console.error("Search API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch search results" },
      { status: 500 }
    );
  }
}
