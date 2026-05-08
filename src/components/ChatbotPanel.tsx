"use client";

import { FormEvent, useState } from "react";
import { ChatSuggestion } from "@/types/project";

interface ChatApiResponse {
  suggestions: ChatSuggestion[];
}

export function ChatbotPanel() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<ChatSuggestion[]>([]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat-suggestions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query })
      });

      if (!response.ok) {
        throw new Error("Could not fetch ideas. Try a more specific project phrase.");
      }

      const data = (await response.json()) as ChatApiResponse;
      setSuggestions(data.suggestions);
    } catch (fetchError) {
      setError(fetchError instanceof Error ? fetchError.message : "Unexpected error.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="panel">
      <div className="panel-headline">
        <h2>Idea Assistant</h2>
        <p>Ask for videos, tutorials, and Pinterest ideas for any project.</p>
      </div>

      <form className="chat-form" onSubmit={onSubmit}>
        <input
          placeholder="Example: DIY mudroom bench with storage"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          required
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? "Searching..." : "Find Ideas"}
        </button>
      </form>

      {error ? <p className="error-text">{error}</p> : null}

      <ul className="suggestions">
        {suggestions.map((item) => (
          <li key={item.id}>
            <span className="source-badge">{item.source}</span>
            <a href={item.url} target="_blank" rel="noreferrer">
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
