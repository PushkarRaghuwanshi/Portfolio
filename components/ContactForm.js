"use client";

import { useState } from "react";
import { SendIcon } from "./Icons";

// No backend needed: the form opens the visitor's email app with the message pre-filled.
export default function ContactForm({ email }) {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const subject = form.subject || `Hello from ${form.name}`;
    const body = `${form.message}\n\n${form.name}\n${form.email}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="card form reveal" onSubmit={submit}>
      <div className="form__row">
        <label>
          <span>Name</span>
          <input required value={form.name} onChange={update("name")} placeholder="Your name" autoComplete="name" />
        </label>
        <label>
          <span>Email</span>
          <input required type="email" value={form.email} onChange={update("email")} placeholder="you@company.com" autoComplete="email" />
        </label>
      </div>
      <label>
        <span>Subject</span>
        <input value={form.subject} onChange={update("subject")} placeholder="Job opportunity, project, or just hello" />
      </label>
      <label>
        <span>Message</span>
        <textarea required rows={5} value={form.message} onChange={update("message")} placeholder="Tell me a little about what you have in mind..." />
      </label>
      <button type="submit" className="btn btn--primary btn--block">
        <SendIcon width={18} height={18} /> Send message
      </button>
      {sent && (
        <p className="form__note" role="status">
          Your email app should open with the message ready. If it didn't, write to <a href={`mailto:${email}`}>{email}</a>.
        </p>
      )}
    </form>
  );
}
