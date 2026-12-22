"use client";

import { useState } from "react";

const inputClass =
  "w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder-white/60 outline-none transition focus:border-frost";

export default function DealerFinder() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: connect this to Vista's real dealer list or your backend.
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-3xl bg-white/10 p-10 text-center">
        <h3 className="mb-2 text-xl font-semibold">Thanks, we&apos;re on it!</h3>
        <p className="text-white/90">
          We&apos;ll share the nearest Vista dealer with you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-3xl bg-white/10 p-6 backdrop-blur md:p-8">
      <input name="location" required placeholder="Enter your city or pincode" className={inputClass} />
      <input name="phone" required type="tel" placeholder="Your phone number" className={inputClass} />
      <button
        type="submit"
        className="rounded-full bg-white px-8 py-3 text-sm font-medium text-deep transition hover:bg-frost"
      >
        Find a dealer near me
      </button>
    </form>
  );
}