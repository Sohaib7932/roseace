"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "./icons";

export function EnquiryForm({ kind }: { kind: "newsletter" | "contact" }) {
  const newsletter = kind === "newsletter";
  const [result, setResult] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!newsletter) {
      const phone = String(new FormData(form).get("phone"));
      if (!/^[+\d(). -]+$/.test(phone) || phone.replace(/\D/g, "").length < 7) {
        setResult("Please enter a valid phone number.");
        return;
      }
    }
    setResult(
      newsletter
        ? "Preview complete. No subscription was created."
        : "Preview complete. No message was sent.",
    );
    form.reset();
  }

  return (
    <form
      method="dialog"
      onSubmit={submit}
      onInput={() => setResult("")}
      className={newsletter ? "newsletter" : "query"}
    >
      <label>
        <span>Name</span>
        <input
          name="name"
          autoComplete="name"
          placeholder="Name"
          maxLength={120}
          required
          pattern={".*\\S.*"}
        />
      </label>
      <label>
        <span>Email</span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Email address"
          pattern={".+@.+\\..+"}
          maxLength={254}
          required
        />
      </label>
      {newsletter ? (
        <label className="choice">
          <input type="checkbox" name="daily" defaultChecked />
          Daily Newsletter
        </label>
      ) : (
        <>
          <label>
            <span>Phone</span>
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="Phone"
              required
              minLength={7}
              maxLength={30}
            />
          </label>
          <label>
            <span>Subject</span>
            <input name="subject" placeholder="Subject" required pattern={".*\\S.*"} maxLength={180} />
          </label>
          <label className="wide">
            <span>Message</span>
            <textarea name="message" placeholder="Message" rows={4} maxLength={3000} />
          </label>
        </>
      )}
      <button className={`pill ${newsletter ? "light" : "dark"}`} type="submit">
        {newsletter ? "Subscribe" : "Submit"} <Icon name="arrow" size={18} />
      </button>
      <p className="wide" role="status">
        {result}
      </p>
    </form>
  );
}
