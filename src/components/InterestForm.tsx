"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  homeTypes,
  interestProperties,
  mortgageOptions,
  moveTimelines,
} from "@/data/homes";

type Status = "idle" | "submitting" | "success" | "error";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  propertyInterest: "general",
  homeType: "",
  moveTimeline: "",
  mortgageInterest: "",
  preferredArea: "",
  notes: "",
  website: "",
};

export function InterestForm() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const onInquire = (event: Event) => {
      const propertyId = (event as CustomEvent<string>).detail;
      if (!propertyId) return;
      setForm((current) => ({ ...current, propertyInterest: propertyId }));
      setStatus("idle");
      setMessage("");
    };
    window.addEventListener("vla-inquire", onInquire);
    return () => window.removeEventListener("vla-inquire", onInquire);
  }, []);

  function update(name: string, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrors({});
    setMessage("");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        errors?: Record<string, string>;
      };

      if (!response.ok || !payload.ok) {
        setStatus("error");
        setErrors(payload.errors ?? {});
        setMessage(payload.message ?? "Please review the highlighted fields.");
        return;
      }

      setStatus("success");
      setMessage(payload.message ?? "Thank you. Your inquiry is on the VLA Homes interest list.");
      setForm(emptyForm);
    } catch {
      setStatus("error");
      setMessage("We could not send your inquiry. Please email info@vestloansatl.com.");
    }
  }

  return (
    <section className="section interest" id="interest" aria-labelledby="interest-heading">
      <div className="container interest-grid">
        <div>
          <p className="eyebrow light">Buyer interest list</p>
          <h2 id="interest-heading">
            Your next home.
            <em> Let&apos;s talk.</em>
          </h2>
          <p>
            Tell us where you would like to live and which VLA Homes property has your attention.
            Join the interest list to begin a conversation about Metro Atlanta opportunities.
          </p>
          <p className="contact-line">
            Prefer to write directly? <a href="mailto:info@vestloansatl.com">info@vestloansatl.com</a>
          </p>
        </div>

        <form className="interest-form" onSubmit={onSubmit} noValidate>
          <h3>Join our interest list</h3>
          <p className="form-intro">A VLA Homes representative or realtor will follow up with you.</p>

          {status === "success" ? (
            <div className="form-success" role="status">
              <strong>Inquiry received.</strong>
              <p>{message}</p>
              <button className="button" type="button" onClick={() => setStatus("idle")}>
                Send another inquiry
              </button>
            </div>
          ) : (
            <>
              <label>
                Name
                <input
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={120}
                  value={form.name}
                  onChange={(event) => update("name", event.target.value)}
                />
                {errors.name ? <span className="field-error">{errors.name}</span> : null}
              </label>
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={form.email}
                  onChange={(event) => update("email", event.target.value)}
                />
                {errors.email ? <span className="field-error">{errors.email}</span> : null}
              </label>
              <label>
                Phone
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  maxLength={40}
                  value={form.phone}
                  onChange={(event) => update("phone", event.target.value)}
                />
                {errors.phone ? <span className="field-error">{errors.phone}</span> : null}
              </label>
              <label>
                Property of Interest
                <select
                  name="propertyInterest"
                  value={form.propertyInterest}
                  onChange={(event) => update("propertyInterest", event.target.value)}
                >
                  {interestProperties.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Home Type
                <select
                  name="homeType"
                  required
                  value={form.homeType}
                  onChange={(event) => update("homeType", event.target.value)}
                >
                  <option value="">Select a home type</option>
                  {homeTypes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                {errors.homeType ? <span className="field-error">{errors.homeType}</span> : null}
              </label>
              <label>
                Move Timeframe
                <select
                  name="moveTimeline"
                  required
                  value={form.moveTimeline}
                  onChange={(event) => update("moveTimeline", event.target.value)}
                >
                  <option value="">Select a timeframe</option>
                  {moveTimelines.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                {errors.moveTimeline ? <span className="field-error">{errors.moveTimeline}</span> : null}
              </label>
              <label>
                Connect with a Mortgage Professional
                <select
                  name="mortgageInterest"
                  required
                  value={form.mortgageInterest}
                  onChange={(event) => update("mortgageInterest", event.target.value)}
                >
                  <option value="">Select an option</option>
                  {mortgageOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                {errors.mortgageInterest ? (
                  <span className="field-error">{errors.mortgageInterest}</span>
                ) : null}
              </label>
              <label>
                Preferred Area
                <input
                  name="preferredArea"
                  required
                  maxLength={160}
                  placeholder="City, neighborhood, or county"
                  value={form.preferredArea}
                  onChange={(event) => update("preferredArea", event.target.value)}
                />
                {errors.preferredArea ? <span className="field-error">{errors.preferredArea}</span> : null}
              </label>
              <label className="full">
                Notes
                <textarea
                  name="notes"
                  rows={4}
                  maxLength={1000}
                  placeholder="Share anything else that would help us understand your search"
                  value={form.notes}
                  onChange={(event) => update("notes", event.target.value)}
                />
              </label>
              <div className="honeypot" aria-hidden="true">
                <label>
                  Leave this blank
                  <input
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(event) => update("website", event.target.value)}
                  />
                </label>
              </div>
              <p className="disclosure">
                Your contact information and home preferences will be shared with VLA Homes (Vest
                Loans ATL) and The Kind Team at Compass to respond to your inquiry.
              </p>
              <button className="button" type="submit" disabled={status === "submitting"}>
                {status === "submitting" ? "Sending…" : "Join Interest List"}
              </button>
              {status === "error" ? (
                <p className="form-status" role="alert">
                  {message}
                </p>
              ) : null}
            </>
          )}
        </form>
      </div>
    </section>
  );
}
