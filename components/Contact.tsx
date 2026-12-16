"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { contact, labels, booking, footer } from "@/data/resort";

const { form } = contact;

export function EnquiryForm({ summary }: { summary?: string }) {
  const [draft, setDraft] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = summary ? booking.subject : String(data.get("topic"));
    const lines = [
      summary,
      [data.get("firstName"), data.get("lastName")].join(" "),
      data.get("email"),
      data.get("phone"),
      data.get("message"),
    ].filter(Boolean);
    const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n\n"))}`;
    setDraft(`mailto:${footer.email}?${query}`);
    window.location.href = `mailto:${footer.email}?${query}`;
  }
  return (
    <form className="enquiry" onSubmit={submit} onChange={() => setDraft("")}>
      <h3>{summary ? booking.request : form.title}</h3>
      <label>
        {form.firstNameLabel}
        <input
          name="firstName"
          autoComplete="given-name"
          placeholder={form.firstNamePlaceholder}
          required
        />
      </label>
      <label>
        {form.lastNameLabel}
        <input
          name="lastName"
          autoComplete="family-name"
          placeholder={form.lastNamePlaceholder}
          required
        />
      </label>
      <label>
        {form.emailLabel}
        <input
          name="email"
          autoComplete="email"
          type="email"
          placeholder={form.emailPlaceholder}
          required
        />
      </label>
      <label>
        {form.phoneLabel}
        <input name="phone" autoComplete="tel" type="tel" placeholder={form.phonePlaceholder} />
      </label>
      {!summary && (
        <label className="wide">
          {form.topicLabel}
          <select name="topic" required defaultValue="">
            <option value="" disabled>
              {form.topicPlaceholder}
            </option>
            {form.topicOptions.map((topic) => (
              <option key={topic}>{topic}</option>
            ))}
          </select>
        </label>
      )}
      <label className="wide">
        {form.messageLabel}
        <textarea name="message" rows={4} placeholder={form.messagePlaceholder} required={!summary} />
      </label>
      <div className="wide">
        <p className="hint">{labels.emailHint}</p>
        <button className="button" type="submit">
          {summary ? booking.request : form.submitText}
          <ArrowUpRight size={19} />
        </button>
      </div>
      {draft && (
        <div className="wide draft" role="status">
          <strong>{labels.draft}</strong>
          <p>{labels.draftHint}</p>
          <a href={draft}>{labels.sendDraft}</a>
          <a href={contact.channels[0].href}>{contact.channels[0].linkText}</a>
        </div>
      )}
    </form>
  );
}

export default function Contact() {
  return (
    <section className="wrap space split contact" id="contact">
      <div>
        <div className="eyebrow">{contact.eyebrow}</div>
        <h2>
          {contact.headingLine1} <em>{contact.headingLine2}</em>
        </h2>
        <p>{contact.description}</p>
        <div className="channels">
          {contact.channels.map((channel) => (
            <a key={channel.icon} href={channel.href}>
              {channel.icon === "mail" ? <Mail /> : <Phone />}
              <span>
                <small>{channel.title}</small>
                {channel.linkText}
              </span>
            </a>
          ))}
        </div>
      </div>
      <EnquiryForm />
    </section>
  );
}
