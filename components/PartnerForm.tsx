"use client";

import { useState } from "react";
import { brand, formEndpoint, socials, tiers } from "@/content/site";

const placeholder = formEndpoint.includes("YOUR_FORM_ID");

export function PartnerForm() {
  const [note, setNote] = useState("");

  return (
    <form
      className="form"
      action={formEndpoint}
      method="POST"
      onSubmit={(event) => {
        if (!placeholder) return;
        event.preventDefault();
        setNote(`The form is not connected yet. Email ${brand.enquiryEmail} and the note will reach the crew once that inbox is confirmed.`);
      }}
    >
      <input type="hidden" name="_subject" value="BONDI 3x3 — partner enquiry" />
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Company
        <input name="company" autoComplete="organization" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Phone
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <label>
        Interest
        <select name="interest" required defaultValue="">
          <option value="" disabled>
            Choose a way in
          </option>
          {tiers.map((tier) => (
            <option key={tier.id} value={tier.name}>
              {tier.name}
            </option>
          ))}
          <option value="Not sure yet">Not sure yet — get in early</option>
        </select>
      </label>
      <label>
        Message
        <textarea name="message" rows={5} required />
      </label>
      <button className="btn btn-navy" type="submit">
        Join the crew
      </button>
      {note ? <p role="status">{note}</p> : null}
      <p className="gap-note">{placeholder ? "[DATA NEEDED: Formspree endpoint]" : "Sent through Formspree."}</p>
      <p>
        <a href={`mailto:${brand.enquiryEmail}`}>{brand.enquiryEmail}</a>
      </p>
      <p className="gap-note">{brand.enquiryEmailNote}</p>
      {brand.deckUrl ? (
        <a className="btn btn-line" href={brand.deckUrl}>
          Download the deck
        </a>
      ) : (
        <p className="gap-note">{brand.deckNote}</p>
      )}
      <ul>
        {socials.map((social) => (
          <li key={social.id}>
            {social.url ? <a href={social.url}>{social.label}</a> : <span className="gap-note">{social.note}</span>}
          </li>
        ))}
      </ul>
    </form>
  );
}
