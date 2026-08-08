"use client";

import { useState, type FormEvent } from "react";

type Message = {
  id: string;
  sender: string;
  body: string;
  createdAt: string;
};

export function MessagesClient({ initialMessages }: { initialMessages: Message[] }) {
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!draft.trim()) return;
    setSending(true);
    setError(null);

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: draft.trim() }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? "Could not send message.");
        return;
      }
      setMessages((prev) => [...prev, json.message]);
      setDraft("");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="rounded-2xl bg-white border border-navy-100 flex flex-col h-[32rem]">
      <div className="px-6 py-4 border-b border-navy-100">
        <h2 className="font-display font-bold text-navy">Your funding team</h2>
        <p className="text-xs text-muted">Secure messaging — replies typically within 1 business day.</p>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {messages.length === 0 && <p className="text-sm text-muted">No messages yet. Say hello below.</p>}
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.sender === "client" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
                m.sender === "client" ? "bg-navy text-white" : "bg-paper text-navy-700"
              }`}
            >
              <p>{m.body}</p>
              <p className={`mt-1 text-[10px] ${m.sender === "client" ? "text-navy-200" : "text-muted"}`}>
                {new Date(m.createdAt).toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="border-t border-navy-100 p-4 flex gap-3">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type a message…"
          className="flex-1 rounded-full border border-navy-100 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
        />
        <button
          type="submit"
          disabled={sending || !draft.trim()}
          className="inline-flex items-center rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-teal-400 transition-colors disabled:opacity-60"
        >
          Send
        </button>
      </form>
      {error && <p className="px-6 pb-3 text-xs text-red-600">{error}</p>}
    </div>
  );
}
