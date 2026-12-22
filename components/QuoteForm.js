"use client";

import { useState } from "react";

const inputClass =
  "w-full rounded-xl border border-ice-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-glacier focus:ring-2 focus:ring-glacier/20";

export default function QuoteForm({ productName, operations }) {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: send the form data to your backend / email service here.
    // const data = Object.fromEntries(new FormData(e.target));
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-3xl bg-white p-10 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-ice-100 text-2xl text-glacier">
          &#10003;
        </div>
        <h3 className="mb-2 text-xl font-semibold">Thank you!</h3>
        <p className="text-deep/70">
          We&apos;ve received your quote request for {productName}. The Vista team will contact you soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-8">
      <input name="name" required placeholder="Full name" className={inputClass} />
      <input name="phone" required type="tel" placeholder="Phone number" className={inputClass} />
      <input name="email" type="email" placeholder="Email address" className={inputClass} />
      <input name="city" required placeholder="City / Pincode" className={inputClass} />
      <input name="width" placeholder="Window width (cm)" className={inputClass} />
      <input name="height" placeholder="Window height (cm)" className={inputClass} />

      <select name="operation" defaultValue="" className={`${inputClass} md:col-span-2`}>
        <option value="" disabled>How would you like to operate it?</option>
        {operations.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>

      <textarea
        name="message"
        rows={3}
        placeholder="Anything else we should know? (optional)"
        className={`${inputClass} md:col-span-2`}
      />

      <button
        type="submit"
        className="rounded-full bg-glacier px-8 py-3 text-sm font-medium text-white transition hover:bg-ocean md:col-span-2"
      >
        Get my quote
      </button>
    </form>
  );
}