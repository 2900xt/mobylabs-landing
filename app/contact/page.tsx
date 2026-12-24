"use client";

import { useState } from "react";

const empty = { name: "", email: "", organization: "", message: "" };

const field =
  "mt-2 w-full border border-rule bg-transparent px-3 py-2.5 text-sm outline-none transition-colors hover:border-muted focus:border-accent";

export default function Contact() {
  const [formData, setFormData] = useState(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to submit form");

      setStatus("sent");
      setFormData(empty);
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("error");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main className="mx-auto grid w-full max-w-6xl flex-1 content-start gap-x-16 gap-y-12 px-6 pb-20 pt-12 sm:pt-16 md:grid-cols-2">
      <div>
        <h1 className="display text-5xl leading-none sm:text-7xl">Talk to us</h1>
        <p className="mt-6 max-w-[44ch] text-sm text-muted sm:text-base">
          If you monitor, study or work in the ocean, tell us what&apos;s
          hardest about it. We read every message.
        </p>
        <a
          href="mailto:contact@mobylabs.org"
          className="mt-6 inline-block border-b border-accent pb-0.5 text-sm text-accent transition-colors hover:border-foreground hover:text-foreground"
        >
          contact@mobylabs.org
        </a>
      </div>

      {status === "sent" ? (
        <p role="status" className="border-t border-rule pt-6 text-sm">
          Thanks, we have your message. We&apos;ll reply to the email you gave
          us.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="text-muted">
              Name
            </label>
            <input
              id="name"
              name="name"
              autoComplete="name"
              required
              value={formData.name}
              onChange={handleChange}
              className={field}
            />
          </div>
          <div>
            <label htmlFor="email" className="text-muted">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={formData.email}
              onChange={handleChange}
              className={field}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="organization" className="text-muted">
              Organization (optional)
            </label>
            <input
              id="organization"
              name="organization"
              autoComplete="organization"
              value={formData.organization}
              onChange={handleChange}
              className={field}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="message" className="text-muted">
              What you do, and what&apos;s hardest about it
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              required
              value={formData.message}
              onChange={handleChange}
              className={`${field} resize-y`}
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={status === "sending"}
              className="cursor-pointer border border-accent bg-background px-5 py-3 text-sm text-foreground transition-colors hover:bg-accent hover:text-background active:translate-y-px disabled:cursor-not-allowed disabled:opacity-40"
            >
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
            {status === "error" && (
              <p role="alert" className="mt-4 text-sm">
                That didn&apos;t send. Please email{" "}
                <a
                  href="mailto:contact@mobylabs.org"
                  className="text-accent underline underline-offset-4"
                >
                  contact@mobylabs.org
                </a>{" "}
                instead.
              </p>
            )}
          </div>
        </form>
      )}
    </main>
  );
}
