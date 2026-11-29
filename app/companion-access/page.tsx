"use client";

import { useState, type FormEvent } from "react";

/* The Companion's password screen, in the same style as the Connect page. */

const CSS = `
  body { background: #F6F5F2; }
  .ca { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 120px 6vw 60px;
    box-sizing: border-box; background: #F6F5F2; color: #2F2F2F; font-family: 'Red Hat Display', Inter, sans-serif; }
  .ca-card { width: min(100%, 520px); border: 1px solid #D9D5CC; border-radius: 24px; background: #FBFAF7;
    padding: clamp(30px, 4vw, 52px); box-sizing: border-box; }
  .ca-k { margin: 0 0 14px; font: 500 11px/1 'Red Hat Display', Inter, sans-serif; letter-spacing: .16em; text-transform: uppercase; color: #6B6862; }
  .ca h1 { margin: 0; font: 500 clamp(32px, 3.4vw, 46px)/1 'Red Hat Display', Inter, sans-serif; text-transform: uppercase; letter-spacing: -.005em; }
  .ca-p { margin: 16px 0 30px; color: #5C5A55; font: 400 17px/1.5 'Red Hat Display', Inter, sans-serif; }
  .ca-field { margin: 0; border: 1px solid #D9D5CC; border-radius: 12px; padding: 0 16px 2px; transition: border-color .2s; }
  .ca-field:focus-within { border-color: #2F2F2F; }
  .ca-field legend { padding: 0 6px; margin-left: -6px; font: 500 11px/1 'Red Hat Display', Inter, sans-serif; letter-spacing: .16em; text-transform: uppercase; color: #6B6862; }
  .ca-field input { display: block; width: 100%; border: 0; outline: none; background: transparent; padding: 8px 0 12px;
    font: 400 17px/1.4 Inter, sans-serif; color: #2F2F2F; box-sizing: border-box; }
  .ca-btn { margin-top: 22px; height: 56px; padding: 0 44px; border: 1.5px solid #2F2F2F; border-radius: 5px; background: #2F2F2F;
    color: #F6F5F2; font: 400 14px 'Red Hat Display', Inter, sans-serif; letter-spacing: .2em; text-transform: uppercase; cursor: pointer;
    transition: background .25s, color .25s; }
  .ca-btn:hover, .ca-btn:focus-visible { background: transparent; color: #2F2F2F; outline: none; }
  .ca-btn:disabled { opacity: .6; cursor: wait; }
  .ca-err { margin: 14px 0 0; color: #B23B3B; font: 400 15px/1.5 'Red Hat Display', Inter, sans-serif; }
  .ca-help { margin: 26px 0 0; padding-top: 22px; border-top: 1px solid #D9D5CC; color: #6B6862; font: 400 15px/1.5 'Red Hat Display', Inter, sans-serif; }
  .ca-help a { color: inherit; }
`;

export default function CompanionAccess() {
  const [status, setStatus] = useState<"idle" | "checking" | "wrong">("idle");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("checking");
    const password = String(new FormData(e.currentTarget).get("password") || "");
    try {
      const res = await fetch("/api/companion-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        const next = new URLSearchParams(window.location.search).get("next") || "/companion";
        window.location.assign(next.startsWith("/companion") ? next : "/companion");
        return;
      }
    } catch {
      /* fall through */
    }
    setStatus("wrong");
  };

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Red+Hat+Display:wght@400;500&display=swap" />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main className="ca">
        <section className="ca-card">
          <p className="ca-k">For participants</p>
          <h1>FRAME Companion</h1>
          <p className="ca-p">Enter the password your FRAME facilitator gave you.</p>
          <form onSubmit={submit}>
            <fieldset className="ca-field">
              <legend>Password</legend>
              <input name="password" type="password" required autoFocus autoComplete="current-password" placeholder="Password" />
            </fieldset>
            {status === "wrong" && <p className="ca-err" role="alert">That password didn&apos;t work. Check it and try again.</p>}
            <button className="ca-btn" type="submit" disabled={status === "checking"}>
              {status === "checking" ? "Checking…" : "Enter"}
            </button>
          </form>
          <p className="ca-help">
            Need the password? Email <a href="mailto:hello@frame.institute">hello@frame.institute</a>.
          </p>
        </section>
      </main>
    </>
  );
}
