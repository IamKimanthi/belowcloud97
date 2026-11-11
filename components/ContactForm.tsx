"use client";

import { useState, type FormEvent } from "react";
import { field, label, submitButton } from "./formStyles";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="border border-accent p-10 text-center">
        <p className="text-2xl font-black">
          Thank you. We will be in touch shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6 md:grid-cols-2">
      <div>
        <label htmlFor="c-name" className={label}>
          Name
        </label>
        <input id="c-name" required className={field} />
      </div>
      <div>
        <label htmlFor="c-email" className={label}>
          Email
        </label>
        <input id="c-email" type="email" required className={field} />
      </div>
      <div className="md:col-span-2">
        <label htmlFor="c-topic" className={label}>
          This is about
        </label>
        <select id="c-topic" className={field}>
          <option>Bespoke</option>
          <option>Upcycled</option>
          <option>Custom project</option>
          <option>Collaboration</option>
          <option>Press / media</option>
          <option>General enquiry</option>
        </select>
      </div>
      <div className="md:col-span-2">
        <label htmlFor="c-message" className={label}>
          Message
        </label>
        <textarea id="c-message" rows={5} required className={field} />
      </div>
      <button type="submit" className={submitButton}>
        Start a conversation
      </button>
    </form>
  );
}
