"use client";

import { useState } from "react";

const fields = [
  { name: "name", label: "Name", type: "text", required: true, half: true },
  { name: "email", label: "Email", type: "email", required: true, half: true },
  { name: "organization", label: "Vessel or operator", type: "text", required: false, half: true },
  { name: "deploymentArea", label: "Where you operate", type: "text", required: true, half: true },
  { name: "useCase", label: "How you'd use it", type: "text", required: true, half: false },
] as const;

const empty = {
  name: "",
  email: "",
  organization: "",
  deploymentArea: "",
  useCase: "",
};

export default function Contact() {
  const [formData, setFormData] = useState(empty);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">(
    "idle"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to submit form");

      setSubmitStatus("success");
      setFormData(empty);
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-6 py-4">
      <p className="label tick">Request a unit</p>
      <h1 className="display text-5xl leading-[0.85]">Keiko 1</h1>
      <p className="mt-2 text-sm text-muted">
        $800–1,200 per unit, installed. Tell us where you operate and
        we&apos;ll come back with a quote.
      </p>

      {submitStatus === "success" ? (
        <p className="mt-6 text-sm">
          Thank you — we have your details and will reply at the email you gave
          us.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5">
          <div className="grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.name} className={field.half ? "" : "sm:col-span-2"}>
                <label htmlFor={field.name} className="label block">
                  {field.label}
                </label>
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  required={field.required}
                  value={formData[field.name]}
                  onChange={handleChange}
                  className="mt-1 w-full border-b border-rule bg-transparent py-1 text-sm outline-none transition-colors focus:border-accent"
                />
              </div>
            ))}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 border-b border-accent pb-0.5 text-sm text-accent transition-colors hover:border-foreground hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isSubmitting ? "Sending…" : "Send request"}
          </button>

          {submitStatus === "error" && (
            <p className="mt-3 text-sm text-muted">
              Something went wrong. Email{" "}
              <a
                href="mailto:contact@mobylabs.org"
                className="text-accent underline underline-offset-4"
              >
                contact@mobylabs.org
              </a>{" "}
              instead.
            </p>
          )}
        </form>
      )}
    </main>
  );
}
