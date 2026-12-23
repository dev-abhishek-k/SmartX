"use client";

import { FormEvent, useState } from "react";

type FormType = "membership" | "contact";

export function EnquiryForm({ type }: { type: FormType }) {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [error, setError] = useState("");
  const membership = type === "membership";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type }),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(
          result.error || "Your message could not be sent. Please try again.",
        );
      setStatus("success");
      form.reset();
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Something went wrong. Please try again.",
      );
      setStatus("error");
    }
  }

  return (
    <form className="enquiry-form" onSubmit={submit}>
      <div className="form-grid">
        <label className="form-field">
          Your name <span aria-hidden="true">*</span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            minLength={2}
            maxLength={100}
            required
            placeholder="Jane Smith"
          />
        </label>
        <label className="form-field">
          Email address <span aria-hidden="true">*</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            placeholder="jane@company.com"
          />
        </label>
        <label className="form-field">
          Phone number <span className="optional">Optional</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            placeholder="+91 00000 00000"
          />
        </label>
        {membership && (
          <label className="form-field">
            Business or organisation <span className="optional">Optional</span>
            <input
              name="organization"
              type="text"
              autoComplete="organization"
              maxLength={120}
              placeholder="Your organisation"
            />
          </label>
        )}
        <label className="form-field form-field-wide">
          {membership ? "A little about you" : "How can we help?"}{" "}
          <span aria-hidden="true">*</span>
          <textarea
            name="message"
            rows={4}
            minLength={10}
            maxLength={3000}
            required
            placeholder={
              membership
                ? "Tell us a little about your work and what brings you here…"
                : "Write your message here…"
            }
          />
        </label>
      </div>
      <p className="form-note">
        By sending this form, you agree to our{" "}
        <a href="/privacy">privacy policy</a>.
      </p>
      <button
        className="button button-dark form-submit"
        type="submit"
        disabled={status === "sending"}
      >
        {status === "sending"
          ? "Sending…"
          : membership
            ? "Send membership enquiry"
            : "Send your message"}
        <span aria-hidden="true">↗</span>
      </button>
      <div
        className={`form-status form-status-${status}`}
        aria-live="polite"
        role={status === "error" ? "alert" : "status"}
      >
        {status === "success"
          ? "Thank you. Your enquiry has been received."
          : status === "error"
            ? error
            : ""}
      </div>
    </form>
  );
}
