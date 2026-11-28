"use client";
import { useState } from "react";
const f = "mt-1 w-full rounded border border-charcoal/25 bg-ivory px-3 py-2.5";
export default function Inquiry() {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(""); setState("sending");
    const form = e.currentTarget;
    const res = await fetch("/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) }).catch(() => null);
    if (res && res.ok) { form.reset(); setState("done"); return; }
    setErr(res ? ((await res.json().catch(() => ({}))).error ?? "Something went wrong.") : "Network error. Please try again."); setState("idle");
  }
  return (
    <section id="inquiry" className="px-[clamp(1.25rem,5vw,4.5rem)] py-[clamp(4rem,9vw,8rem)]">
      <h2 className="max-w-[18ch] text-[clamp(2rem,4.6vw,3.5rem)]">Start a conversation</h2>
      <p className="mt-3 max-w-xl text-lg opacity-85">Tell us what you want to create. You can send as many enquiries as you need.</p>
      {state === "done" ? (
        <div role="status" className="mt-8 max-w-xl rounded border border-forest p-6">
          <p className="font-serif text-2xl">Thank you. Your enquiry has been received.</p>
          <button onClick={() => setState("idle")} className="mt-4 rounded-full bg-charcoal px-5 py-2 text-ivory">Send another enquiry</button>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-8 grid max-w-2xl gap-4 sm:grid-cols-2">
          <label>Name<input name="name" required minLength={2} autoComplete="name" className={f} /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" className={f} /></label>
          <label>Phone<input name="phone" type="tel" autoComplete="tel" className={f} /></label>
          <label>Company<input name="company" autoComplete="organization" className={f} /></label>
          <label className="sm:col-span-2">What are you looking for?<textarea name="message" required minLength={5} rows={5} className={f} /></label>
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
          <div className="sm:col-span-2">
            {err && <p role="alert" className="mb-3 text-red-700">{err}</p>}
            <button disabled={state === "sending"} className="rounded-full bg-gold px-7 py-3.5 font-bold text-charcoal disabled:opacity-60">{state === "sending" ? "Sending..." : "Send enquiry"}</button>
          </div>
        </form>
      )}
    </section>
  );
}
