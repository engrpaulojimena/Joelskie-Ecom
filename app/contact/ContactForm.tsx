"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-xl2 border border-slate-100 bg-slate-50 p-10 text-center animate-slideUp">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-signal/10 text-signal">
          <CheckCircle2 className="h-7 w-7" strokeWidth={1.75} />
        </span>
        <p className="font-display text-lg font-semibold text-slate-900">
          Message sent
        </p>
        <p className="text-sm text-slate-500">
          Our team typically replies within one business day.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="space-y-4 rounded-xl2 border border-slate-100 bg-white p-6 shadow-card sm:p-7"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="form-label">Full Name</label>
          <input required type="text" placeholder="Juan Dela Cruz" className="input-field" />
        </div>
        <div>
          <label className="form-label">Email</label>
          <input required type="email" placeholder="you@email.com" className="input-field" />
        </div>
      </div>
      <div>
        <label className="form-label">Subject</label>
        <input required type="text" placeholder="How can we help?" className="input-field" />
      </div>
      <div>
        <label className="form-label">Message</label>
        <textarea required rows={5} placeholder="Tell us more…" className="input-field resize-none" />
      </div>
      <button type="submit" className="btn-primary w-full">
        <Send className="h-4 w-4" />
        Send Message
      </button>
    </form>
  );
}
