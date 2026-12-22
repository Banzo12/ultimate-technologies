"use client";
import { useState } from "react";

const services = ["Website Development", "Mobile App Development", "AI Solutions", "Custom Software", "Business Automation", "Social Media Management", "Other"];
const packages = ["Bronze", "Silver", "Gold", "Custom Solution", "Not Sure Yet"];
const budgets: Record<string, string[]> = {
  "Website Development": ["Under R10,000", "R10,000 – R15,000", "R15,000 – R25,000", "R25,000+", "Not sure yet"],
  "Mobile App Development": ["Under R25,000", "R25,000 – R50,000", "R50,000+", "Not sure yet"],
  "Social Media Management": ["Under R2,000 per month", "R2,000 – R3,500 per month", "R3,500 – R6,000 per month", "R6,000+ per month", "Not sure yet"],
};
const otherBudgets = ["Under R10,000", "R10,000 – R30,000", "R30,000+", "Not sure yet"];

const input = "w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-[15px] text-[#eef2fa] placeholder:text-muted/70 focus:border-brand2";

function Field({ label, id, required, children }: { label: string; id: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm text-silver">{label}{required && <span aria-hidden="true"> *</span>}</label>
      {children}
    </div>
  );
}

export default function EnquiryForm() {
  const [service, setService] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending"); setError("");
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  if (status === "done")
    return (
      <div role="status" className="rounded-[22px] border border-brand2/40 bg-navy2/60 p-10 text-center">
        <h3 className="text-2xl font-semibold">Thank you, your enquiry has been sent.</h3>
        <p className="mt-3 text-muted">We will review your project details and get back to you by email.</p>
      </div>
    );

  return (
    <form id="enquiry-form" onSubmit={onSubmit} className="grid gap-4 rounded-[22px] border border-line bg-navy2/55 p-6 backdrop-blur-lg md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" id="name" required><input id="name" name="name" required maxLength={200} autoComplete="name" className={input} /></Field>
        <Field label="Business name" id="business"><input id="business" name="business" maxLength={200} autoComplete="organization" className={input} /></Field>
        <Field label="Email address" id="email" required><input id="email" name="email" type="email" required autoComplete="email" className={input} /></Field>
        <Field label="Phone number" id="phone"><input id="phone" name="phone" type="tel" maxLength={40} autoComplete="tel" className={input} /></Field>
        <Field label="Service required" id="service" required>
          <select id="service" name="service" required value={service} onChange={(e) => setService(e.target.value)} className={input}>
            <option value="" disabled>Select a service</option>
            {services.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="Preferred package" id="package">
          <select id="package" name="package" defaultValue="Not Sure Yet" className={input}>{packages.map((p) => <option key={p}>{p}</option>)}</select>
        </Field>
      </div>
      <Field label="Estimated project budget" id="budget">
        <select id="budget" name="budget" key={service} defaultValue="Not sure yet" className={input}>
          {(budgets[service] ?? otherBudgets).map((b) => <option key={b}>{b}</option>)}
        </select>
      </Field>
      <Field label="Project description" id="message" required>
        <textarea id="message" name="message" required minLength={10} maxLength={3000} rows={5} placeholder="Tell us what you want to achieve." className={input} />
      </Field>
      <input type="text" name="company_site" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      {status === "error" && <p role="alert" className="text-sm text-red-300">{error}</p>}
      <button type="submit" disabled={status === "sending"} className="rounded-xl bg-brand px-6 py-3.5 font-medium text-white shadow-[0_8px_30px_rgba(47,107,255,0.35)] transition hover:-translate-y-0.5 disabled:opacity-60">
        {status === "sending" ? "Sending..." : "Send Enquiry"}
      </button>
    </form>
  );
}
