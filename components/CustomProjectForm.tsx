"use client";

import { useState, type FormEvent } from "react";
import { field, label, submitButton } from "./formStyles";

export default function CustomProjectForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="border border-accent p-10 text-center">
        <p className="text-2xl font-black">
          Thank you. We will be in touch about your project shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6 md:grid-cols-2">
      <div>
        <label htmlFor="cp-name" className={label}>
          Name
        </label>
        <input id="cp-name" required className={field} />
      </div>
      <div>
        <label htmlFor="cp-email" className={label}>
          Email
        </label>
        <input id="cp-email" type="email" required className={field} />
      </div>
      <div>
        <label htmlFor="cp-whatsapp" className={label}>
          WhatsApp
        </label>
        <input id="cp-whatsapp" required className={field} />
      </div>
      <div>
        <label htmlFor="cp-type" className={label}>
          Project type
        </label>
        <select id="cp-type" className={field}>
          <option>Editorial look</option>
          <option>Performance outfit</option>
          <option>Stage costume</option>
          <option>Creative collaboration</option>
          <option>Special occasion</option>
          <option>Experimental garment</option>
          <option>Brand collaboration</option>
          <option>Fashion shoot</option>
        </select>
      </div>
      <div>
        <label htmlFor="cp-deadline" className={label}>
          Deadline
        </label>
        <input id="cp-deadline" type="date" className={field} />
      </div>
      <div className="md:col-span-2">
        <label htmlFor="cp-desc" className={label}>
          Project description
        </label>
        <textarea id="cp-desc" rows={5} required className={field} />
      </div>
      <button type="submit" className={submitButton}>
        Start a project
      </button>
    </form>
  );
}
