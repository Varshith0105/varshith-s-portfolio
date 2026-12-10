"use client";

import { useState } from "react";
import { CONVERSATION_TYPES, contactSchema } from "@/lib/validation";

type ConversationType = (typeof CONVERSATION_TYPES)[number];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [conversationType, setConversationType] =
    useState<ConversationType>("Job opportunity");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honey, setHoney] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    setFieldErrors({});

    const payload = {
      name,
      email,
      organisation,
      conversationType,
      subject,
      message,
      _honey: honey,
    };

    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten().fieldErrors);
      setStatus({
        type: "error",
        text: "Please fix the validation errors above before sending.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setStatus({
          type: "error",
          text: data.error || "Unable to send message right now.",
        });
      } else {
        setStatus({
          type: "success",
          text: data.message || "Message sent successfully.",
        });
        setName("");
        setEmail("");
        setOrganisation("");
        setSubject("");
        setMessage("");
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error while submitting form. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="border border-[#e1dacb] bg-[#efeae0]/55">
      {/* Terminal Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e1dacb] bg-[#efeae0] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.1em] text-[#6b635a]">
        <span>VARSHITH JULAKANTI TERMINAL · STRUCTURED INTAKE</span>
        <span className="text-[#7a3318]">GUEST@VARSHITH:~$ INIT-COLLAB</span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 p-6 lg:p-8" noValidate>
        {/* Honeypot */}
        <input
          type="text"
          name="_honey"
          value={honey}
          onChange={(e) => setHoney(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />

        {/* 1. Type of conversation */}
        <div>
          <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#1a1816]">
            [?] WHAT KIND OF CONVERSATION IS THIS?
          </label>
          <div className="mt-3 flex flex-wrap gap-2">
            {CONVERSATION_TYPES.map((type) => {
              const active = conversationType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setConversationType(type)}
                  className={`border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors ${
                    active
                      ? "border-[#a44224] bg-[#f5f1ea] text-[#7a3318]"
                      : "border-[#e1dacb] bg-[#f5f1ea]/60 text-[#6b635a] hover:border-[#d6cebd] hover:text-[#1a1816]"
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Name & 3. Email */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#1a1816]"
            >
              [?] WHAT IS YOUR NAME?
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mt-2 w-full border border-[#d6cebd] bg-[#f5f1ea] px-3.5 py-2.5 text-[14px] text-[#1a1816] placeholder:text-[#6f675e] focus:border-[#1a1816] focus:outline-none"
            />
            {fieldErrors.name?.[0] && (
              <p className="mt-1.5 font-mono text-[11px] text-[#a44224]">
                {fieldErrors.name[0]}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#1a1816]"
            >
              [?] WHAT IS YOUR EMAIL?
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-2 w-full border border-[#d6cebd] bg-[#f5f1ea] px-3.5 py-2.5 text-[14px] text-[#1a1816] placeholder:text-[#6f675e] focus:border-[#1a1816] focus:outline-none"
            />
            {fieldErrors.email?.[0] && (
              <p className="mt-1.5 font-mono text-[11px] text-[#a44224]">
                {fieldErrors.email[0]}
              </p>
            )}
          </div>
        </div>

        {/* 4. Organisation & 5. Subject */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-org"
              className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#1a1816]"
            >
              [?] ORGANISATION (OPTIONAL)
            </label>
            <input
              id="contact-org"
              type="text"
              value={organisation}
              onChange={(e) => setOrganisation(e.target.value)}
              placeholder="Company, team, or university"
              className="mt-2 w-full border border-[#d6cebd] bg-[#f5f1ea] px-3.5 py-2.5 text-[14px] text-[#1a1816] placeholder:text-[#6f675e] focus:border-[#1a1816] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#1a1816]"
            >
              [?] SUBJECT
            </label>
            <input
              id="contact-subject"
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Brief topic"
              className="mt-2 w-full border border-[#d6cebd] bg-[#f5f1ea] px-3.5 py-2.5 text-[14px] text-[#1a1816] placeholder:text-[#6f675e] focus:border-[#1a1816] focus:outline-none"
            />
            {fieldErrors.subject?.[0] && (
              <p className="mt-1.5 font-mono text-[11px] text-[#a44224]">
                {fieldErrors.subject[0]}
              </p>
            )}
          </div>
        </div>

        {/* 6. Message */}
        <div>
          <label
            htmlFor="contact-message"
            className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#1a1816]"
          >
            [?] MESSAGE
          </label>
          <textarea
            id="contact-message"
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share details about the role, project scope, or technical problem..."
            className="mt-2 w-full border border-[#d6cebd] bg-[#f5f1ea] px-3.5 py-2.5 text-[14px] leading-[1.6] text-[#1a1816] placeholder:text-[#6f675e] focus:border-[#1a1816] focus:outline-none"
          />
          {fieldErrors.message?.[0] && (
            <p className="mt-1.5 font-mono text-[11px] text-[#a44224]">
              {fieldErrors.message[0]}
            </p>
          )}
        </div>

        {/* Status Message */}
        {status && (
          <div
            role="status"
            className={`border p-3.5 font-mono text-[12px] leading-[1.5] ${
              status.type === "success"
                ? "border-[#1a1816] bg-[#f5f1ea] text-[#1a1816]"
                : "border-[#a44224] bg-[#f5f1ea] text-[#7a3318]"
            }`}
          >
            {status.text}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-[44px] items-center border border-[#1a1816] bg-[#1a1816] px-6 font-mono text-[12px] uppercase tracking-[0.08em] text-[#f5f1ea] transition-colors hover:bg-[#2f2b27] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Sending..." : "Send message →"}
        </button>
      </form>
    </div>
  );
}
