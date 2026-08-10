 "use client";

import { FormEvent, useState } from "react";

type FormData = { name: string; email: string; phone: string };

export default function Home() {
  const [form, setForm] = useState<FormData>({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [saved, setSaved] = useState(false);

  function validate(data: FormData) {
    const next: typeof errors = {};
    if (!data.name.trim()) next.name = "Name is required.";
    if (!data.email.trim()) next.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(data.email)) next.email = "Enter a valid email.";
    if (!data.phone.trim()) next.phone = "Phone is required.";
    return next;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaved(false);
    const next = validate(form);
    setErrors(next);
    if (!Object.keys(next).length) setSaved(true);
  }

  function update(field: keyof FormData, value: string) {
    setForm(prev => ({ ...prev, [field]: value }));
    setSaved(false);
  }

  return (
    <main className="page">
      <section className="card" aria-labelledby="title">
        <div className="header">
          <p className="eyebrow">Account</p>
          <h1 id="title">Settings</h1>
          <p className="subtitle">Update your basic account information.</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input id="name" value={form.name} onChange={e => update("name", e.target.value)}
              aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined}
              placeholder="Basim Zahid" />
            {errors.name && <p id="name-error" className="error">{errors.name}</p>}
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={form.email} onChange={e => update("email", e.target.value)}
              aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined}
              placeholder="you@example.com" />
            {errors.email && <p id="email-error" className="error">{errors.email}</p>}
          </div>

          <div className="field">
            <label htmlFor="phone">Phone</label>
            <input id="phone" type="tel" value={form.phone} onChange={e => update("phone", e.target.value)}
              aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined}
              placeholder="+92 300 1234567" />
            {errors.phone && <p id="phone-error" className="error">{errors.phone}</p>}
          </div>

          <button type="submit">Save settings</button>
          {saved && <p className="success" role="status">Settings saved successfully.</p>}
        </form>
      </section>
    </main>
  );
}
