import { NextRequest, NextResponse } from "next/server";
import { ChatSuggestion } from "@/types/project";

function buildSearchSuggestions(query: string): ChatSuggestion[] {
  const safeQuery = encodeURIComponent(query.trim());

  return [
    {
      id: "yt-1",
      title: `YouTube walkthrough: ${query}`,
      source: "YouTube",
      url: `https://www.youtube.com/results?search_query=${safeQuery}+step+by+step`
    },
    {
      id: "yt-2",
      title: `Best tools and supplies for ${query}`,
      source: "YouTube",
      url: `https://www.youtube.com/results?search_query=${safeQuery}+tools+and+supplies`
    },
    {
      id: "pin-1",
      title: `Pinterest mood board ideas for ${query}`,
      source: "Pinterest",
      url: `https://www.pinterest.com/search/pins/?q=${safeQuery}`
    },
    {
      id: "pin-2",
      title: `Before and after inspiration for ${query}`,
      source: "Pinterest",
      url: `https://www.pinterest.com/search/pins/?q=${safeQuery}+before+after`
    },
    {
      id: "web-1",
      title: `DIY tutorial search: ${query}`,
      source: "Tutorial",
      url: `https://www.google.com/search?q=${safeQuery}+DIY+tutorial`
    },
    {
      id: "web-2",
      title: `Common mistakes to avoid in ${query}`,
      source: "Tutorial",
      url: `https://www.google.com/search?q=${safeQuery}+mistakes+to+avoid`
    }
  ];
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { query?: string };
  const query = body.query?.trim();

  if (!query) {
    return NextResponse.json(
      { message: "Please provide a project idea or question." },
      { status: 400 }
    );
  }

  const suggestions = buildSearchSuggestions(query);
  return NextResponse.json({ suggestions });
}
