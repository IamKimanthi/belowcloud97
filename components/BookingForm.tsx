"use client";

import { useState, type FormEvent } from "react";

const field =
  "w-full border border-ash bg-transparent px-4 py-3.5 text-chalk placeholder:text-stone focus:border-accent focus:outline-none";
const label =
  "mb-2 block text-[11px] font-bold uppercase tracking-widest text-stone";

export default function BookingForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="border border-accent p-10 text-center">
        <p className="text-2xl font-black">
          Thank you. We'll be in touch shortly to confirm your appointment.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6 md:grid-cols-2">
      <div>
        <label htmlFor="name" className={label}>
          Name
        </label>
        <input id="name" required className={field} />
      </div>
      <div>
        <label htmlFor="email" className={label}>
          Email
        </label>
        <input id="email" type="email" required className={field} />
      </div>
      <div>
        <label htmlFor="phone" className={label}>
          Phone / WhatsApp
        </label>
        <input id="phone" required className={field} />
      </div>
      <div>
        <label htmlFor="service" className={label}>
          What's this for
        </label>
        <select id="service" className={field}>
          <option>Bespoke tailoring</option>
          <option>Upcycled consultation</option>
          <option>Custom project</option>
          <option>General fitting</option>
        </select>
      </div>
      <div>
        <label htmlFor="date" className={label}>
          Preferred date
        </label>
        <input id="date" type="date" className={field} />
      </div>
      <div>
        <label htmlFor="time" className={label}>
          Preferred time
        </label>
        <input id="time" type="time" className={field} />
      </div>
      <div className="md:col-span-2">
        <label htmlFor="notes" className={label}>
          Anything we should know
        </label>
        <textarea id="notes" rows={4} className={field} />
      </div>
      <button
        type="submit"
        className="rounded-full bg-accent px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-[0_5px_0_0_rgba(0,0,0,0.35)] md:w-fit"
      >
        Book this appointment
      </button>
    </form>
  );
}
