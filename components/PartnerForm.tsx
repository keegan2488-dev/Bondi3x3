"use client";

import { useState } from "react";
import { brand, formEndpoint } from "@/content/site";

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
        setNote(`Email ${brand.enquiryEmail} and it comes straight to the crew.`);
      }}
    >
      <input type="hidden" name="_subject" value="PERTH SWELL — partner enquiry" />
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
        Interest
        <select name="interest" required defaultValue="">
          <option value="" disabled>
            What are you here for?
          </option>
          <option value="The circuit">The circuit</option>
          <option value="Malaysia">Malaysia</option>
          <option value="Not sure yet">Not sure yet</option>
        </select>
      </label>
      <label>
        Message
        <textarea name="message" rows={4} required />
      </label>
      <button className="btn btn-ocean" type="submit">
        Join the swell
      </button>
      {note ? <p role="status">{note}</p> : null}
      <p>
        <a href={`mailto:${brand.enquiryEmail}`}>{brand.enquiryEmail}</a>
      </p>
    </form>
  );
}
