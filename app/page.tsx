"use client";

import { useState } from "react";
import Link from "next/link";

interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  webViewLink: string;
  thumbnailLink?: string;
}

interface Message {
  role: "user" | "assistant";
  content: string;
  files?: DriveFile[];
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userQuery = input.trim();
    const userMsg: Message = { role: "user", content: userQuery };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userQuery }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(
          typeof data.error === "string"
            ? data.error
            : "Unable to process your request right now. Please try again.",
        );
      }

      const assistantMsg: Message = {
        role: "assistant",
        content: data.reply || "Sorry, I couldn't process that request.",
        files: data.files || [],
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            err instanceof Error
              ? err.message
              : "An error occurred while communicating with Udesign.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const hasMessages = messages.length > 0;
  const cards = [
    { label: "Tutorials", href: "/menu/photoshop-tutorials" },
    { label: "Templates", href: "/menu/poster-guide" },
    { label: "Resources", href: "/menu/general-guide" },
    { label: "Guidelines", href: "/menu" },
  ];

  return (
    <div className="homepage min-h-screen bg-white text-black px-4 py-5 sm:px-6 sm:py-6 font-sans">
      <header className="flex h-10 items-start justify-end">
        <Link
          href="/help"
          className="text-lg font-medium tracking-tight hover:opacity-60 transition sm:text-xl"
        >
          Help
        </Link>
      </header>

      <main className="relative">
        {!hasMessages ? (
          <div className="h-[clamp(150px,24vh,220px)] flex items-center pb-2 sm:pb-4">
            <h1 className="select-none text-[clamp(82px,13vw,170px)] leading-[0.78] font-semibold tracking-[-0.095em]">
              UDesign
            </h1>
          </div>
        ) : (
          <div className="h-[clamp(150px,24vh,220px)] w-full overflow-y-auto px-1 space-y-4 scrollbar-thin">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-2xl px-5 py-4 rounded-2xl border border-black/15 text-base leading-relaxed ${
                    msg.role === "user"
                      ? "bg-black text-white font-medium"
                      : "bg-white text-black"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>

                  {msg.files && msg.files.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-gray-200 space-y-2">
                      <p className="text-xs font-semibold uppercase text-gray-500">
                        Found Drive Documents:
                      </p>
                      <div className="grid grid-cols-1 gap-2">
                        {msg.files.map((file) => (
                          <a
                            key={file.id}
                            href={file.webViewLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center p-2.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition text-sm text-black font-semibold"
                          >
                            <svg
                              className="w-5 h-5 mr-2 flex-shrink-0 text-black"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                            </svg>
                            <span className="truncate">{file.name}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-black text-white px-5 py-3 rounded-2xl text-sm animate-pulse">
                  Udesign is thinking...
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="mt-1 sm:mt-2">
        <form
          onSubmit={handleSubmit}
          className="h-[76px] sm:h-[74px] w-full rounded-[12px] border border-black bg-white px-3 sm:px-4 flex items-start focus-within:ring-1 focus-within:ring-black"
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            placeholder="How can I help you today?"
            rows={1}
            className="h-full w-full bg-transparent resize-none border-none py-3 pr-2 tracking-tight focus:outline-none text-base sm:text-lg text-black placeholder-black"
          />

          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="mt-3 shrink-0 rounded-full bg-black p-2 text-white hover:opacity-70 disabled:opacity-20 transition cursor-pointer"
            aria-label="Send query"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5"
            >
              <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.917H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.917a.75.75 0 0 0 .926.941l18-8a.75.75 0 0 0 0-1.352l-18-8Z" />
            </svg>
          </button>
        </form>

        <p className="h-9 pt-3 text-center text-[11px] leading-none text-black sm:text-xs">
          AI can make mistakes. Learn more here.
        </p>

        <nav
          aria-label="Resource categories"
          className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-2"
        >
          {cards.map((card) => (
            <Link
              key={card.label}
              href={card.href}
              className="flex h-[150px] items-center justify-center rounded-[50px] border border-black text-[clamp(30px,3.1vw,48px)] font-medium tracking-[-0.055em] hover:bg-black hover:text-white transition-colors sm:h-[clamp(150px,20vh,175px)]"
            >
              {card.label}
            </Link>
          ))}
        </nav>
      </footer>
    </div>
  );
}