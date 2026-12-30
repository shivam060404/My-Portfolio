"use client";

import { email } from "@/data/profile";
import { useState } from "react";

export default function Copy() {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <>
      <div className="actions contact-email">
        <a href={`mailto:${email}`}>{email}</a>
        <button
          type="button"
          className="btn"
          aria-label="Copy email"
          onClick={copyEmail}
        >
          Copy
        </button>
      </div>
      <div className="contact-copy-status" role="status">
        {status === "copied" && "Email copied"}
        {status === "manual" && "Select the address below to copy it manually."}
      </div>
      {status === "manual" && (
        <input
          aria-label="Email"
          readOnly
          value={email}
          onFocus={(event) => event.target.select()}
        />
      )}
    </>
  );
}
