"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { MessageCircle, Send, Sparkles, X } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  createdAt: number;
}

const starterPrompts = [
  "Summarize his AI stack",
  "Hardest backend problem solved?",
  "What hackathons has he done?",
];

function formatTimestamp(timestamp: number) {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  async function sendMessage(text: string) {
    const content = text.trim();
    if (!content || isLoading) return;

    setMessages((current) => [
      ...current,
      { role: "user", content, createdAt: Date.now() },
    ]);
    setMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: content }),
      });
      const data: { reply?: unknown; error?: unknown } = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.error === "string"
            ? data.error
            : "The assistant couldn't reply. Please try again.",
        );
      }

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            typeof data.reply === "string"
              ? data.reply
              : "I couldn't generate a reply just now.",
          createdAt: Date.now(),
        },
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            error instanceof Error
              ? error.message
              : "The assistant couldn't reply. Please try again.",
          createdAt: Date.now(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(message);
  }

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans">
      {isOpen && (
        <section
          id="portfolio-ai-assistant"
          aria-label="Anand Tudu portfolio assistant"
          className="fixed bottom-20 right-4 flex h-[460px] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/95 shadow-2xl backdrop-blur-md sm:right-6"
        >
          <header className="flex items-center justify-between border-b border-zinc-800/80 px-4 py-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-300">
                <Sparkles aria-hidden="true" className="size-4" />
              </span>
              <div>
                <h2 className="text-sm font-medium text-zinc-100">Portfolio assistant</h2>
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Anand Tudu · AI
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
              className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-zinc-900 hover:text-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </header>

          <div
            aria-live="polite"
            className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
          >
            {messages.length === 0 ? (
              <div className="flex min-h-full flex-col justify-center">
                <p className="mb-1 text-sm font-medium text-zinc-200">
                  What would you like to know?
                </p>
                <p className="mb-5 text-xs leading-5 text-zinc-500">
                  Ask about Anand’s projects, engineering work, or technology stack.
                </p>
                <div className="flex flex-col items-start gap-2">
                  {starterPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      disabled={isLoading}
                      className="max-w-full rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-2 text-left text-xs text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white disabled:opacity-50"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((entry, index) => (
                <article
                  key={`${entry.createdAt}-${index}`}
                  className={`flex flex-col gap-1.5 ${entry.role === "user" ? "items-end" : "items-start"}`}
                >
                  <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-zinc-600">
                    <span>{entry.role === "user" ? "You" : "Portfolio AI"}</span>
                    <time dateTime={new Date(entry.createdAt).toISOString()}>
                      {formatTimestamp(entry.createdAt)}
                    </time>
                  </div>
                  <p
                    className={`max-w-[90%] whitespace-pre-wrap break-words rounded-xl border px-3 py-2.5 text-xs leading-5 ${
                      entry.role === "user"
                        ? "border-zinc-700/80 bg-zinc-900 text-zinc-200"
                        : "border-zinc-800/80 bg-zinc-900/50 text-zinc-300"
                    }`}
                  >
                    {entry.content}
                  </p>
                </article>
              ))
            )}
            {isLoading && (
              <div className="flex items-center gap-2 font-mono text-[10px] text-zinc-500">
                <span className="flex gap-1" aria-hidden="true">
                  <span className="size-1 animate-pulse rounded-full bg-emerald-400" />
                  <span className="size-1 animate-pulse rounded-full bg-emerald-400 [animation-delay:150ms]" />
                  <span className="size-1 animate-pulse rounded-full bg-emerald-400 [animation-delay:300ms]" />
                </span>
                Thinking…
              </div>
            )}
            <div ref={messagesEndRef} aria-hidden="true" />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-zinc-800/80 p-3"
          >
            <input
              ref={inputRef}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              disabled={isLoading}
              maxLength={4000}
              aria-label="Ask a question"
              placeholder="Ask about Anand’s work…"
              className="min-w-0 flex-1 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-2.5 text-xs text-zinc-100 outline-none placeholder:text-zinc-600 focus:border-zinc-700 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={!message.trim() || isLoading}
              aria-label="Send message"
              className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-800 text-zinc-200 transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send aria-hidden="true" className="size-3.5" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="portfolio-ai-assistant"
        className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-4 py-2 text-xs font-mono text-zinc-200 shadow-xl backdrop-blur-md transition-colors hover:border-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500"
      >
        {isOpen ? (
          <X aria-hidden="true" className="size-3.5" />
        ) : (
          <MessageCircle aria-hidden="true" className="size-3.5" />
        )}
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-50" />
          <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
        </span>
        <span>Ask AI</span>
      </button>
    </div>
  );
}