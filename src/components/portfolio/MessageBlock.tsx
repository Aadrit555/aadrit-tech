"use client";

import { useState, FormEvent } from "react";
import { Mail, Github, Linkedin, Send, Check, AlertCircle } from "lucide-react";
import { profile } from "@/data/portfolio";
import { useCopyFeedback } from "@/lib/client";

export default function MessageBlock() {
  const { copied, copy } = useCopyFeedback();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [hpCompany, setHpCompany] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          hp_company: hpCompany,
        }),
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Could not send message.");
        return;
      }
      setStatus("sent");
      setFeedback(data.message || "Message received.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again or email directly.");
    }
  }

  return (
    <section id="message" className="py-12 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
      <div className="bg-[var(--card)]/95 backdrop-blur-md border border-[var(--border)] rounded-xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 pb-5 border-b border-[var(--border)]">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-bold mb-1">
              contact &amp; message
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium lowercase text-[var(--foreground)]">
              get in touch
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <button
              type="button"
              onClick={() => void copy(profile.contact.email)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--border)] bg-[var(--background)] hover:bg-[var(--foreground)]/5 text-[var(--foreground)] transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Mail className="w-3.5 h-3.5 text-[#f9452d]" />
              )}
              <span>{copied ? "Copied!" : profile.contact.email}</span>
            </button>
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--border)] bg-[var(--background)] hover:bg-[var(--foreground)]/5 text-[var(--foreground)] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--border)] bg-[var(--background)] hover:bg-[var(--foreground)]/5 text-[var(--foreground)] transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5 text-[#0077b5]" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
          {/* Honeypot */}
          <input
            type="text"
            name="hp_company"
            value={hpCompany}
            onChange={(e) => setHpCompany(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="msg-name"
                className="block text-xs font-mono text-[var(--muted)] mb-1.5"
              >
                name
              </label>
              <input
                id="msg-name"
                type="text"
                required
                minLength={2}
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full px-3 py-2 text-sm rounded-md border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:border-emerald-600 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="msg-email"
                className="block text-xs font-mono text-[var(--muted)] mb-1.5"
              >
                email
              </label>
              <input
                id="msg-email"
                type="email"
                required
                maxLength={120}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3 py-2 text-sm rounded-md border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:border-emerald-600 transition-colors"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="msg-subject"
              className="block text-xs font-mono text-[var(--muted)] mb-1.5"
            >
              subject
            </label>
            <input
              id="msg-subject"
              type="text"
              required
              minLength={2}
              maxLength={150}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="What is this about?"
              className="w-full px-3 py-2 text-sm rounded-md border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:border-emerald-600 transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="msg-body"
              className="block text-xs font-mono text-[var(--muted)] mb-1.5"
            >
              message
            </label>
            <textarea
              id="msg-body"
              required
              minLength={5}
              maxLength={2500}
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message..."
              className="w-full px-3 py-2 text-sm rounded-md border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:border-emerald-600 transition-colors resize-y"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-zinc-900 dark:bg-emerald-500 text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-emerald-400 disabled:opacity-60 text-xs font-mono font-semibold transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{status === "sending" ? "Sending..." : "Send message"}</span>
            </button>

            {status === "sent" && (
              <p className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-700 dark:text-emerald-400">
                <Check className="w-4 h-4" />
                <span>{feedback}</span>
              </p>
            )}
            {status === "error" && (
              <p className="inline-flex items-center gap-1.5 text-xs font-mono text-[#dc2626] dark:text-[#f87171]">
                <AlertCircle className="w-4 h-4" />
                <span>{feedback}</span>
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
