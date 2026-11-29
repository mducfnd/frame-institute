"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

/* The Companion's password screen, in the same style as the Connect page. */

const CSS = `
  body { background: #F6F5F2; }
  .ca { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 120px 6vw 60px;
    box-sizing: border-box; background: #F6F5F2; color: #2F2F2F; font-family: 'Red Hat Display', Inter, sans-serif; }
  .ca-card { width: min(100%, 520px); border: 1px solid #D9D5CC; border-radius: 24px; background: #FBFAF7;
    padding: clamp(30px, 4vw, 52px); box-sizing: border-box; }
  .ca-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 20px; }
  .ca-a { flex: none; width: clamp(96px, 11vw, 136px); height: auto; overflow: visible; margin-bottom: 4px; }
  .ca-a .k { stroke: #FBFAF7; stroke-width: 54; }
  .ca-a .l, .ca-a .w { stroke-width: 15; }
  .ca-a .k, .ca-a .l { stroke-dasharray: 1 1; stroke-dashoffset: 1; animation: caDraw 1.5s cubic-bezier(.6,0,.2,1) forwards paused; }
  .ca-a.go .k, .ca-a.go .l { animation-play-state: running; }
  .ca-a .w { stroke-dasharray: 0 1; }
  @keyframes caDraw { to { stroke-dashoffset: 0; } }
  @media (prefers-reduced-motion: reduce) { .ca-a .k, .ca-a .l { animation: none; stroke-dashoffset: 0; } }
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

/* the four-line A, as on the Connect page: draws in, one pass of the colours, then rests (once) */
const COLS = ["#2F2F2F", "#7DB8D6", "#E55934", "#F2B950"];
const LEG = (c: number) => {
  const x0 = 1992.8 + 42 * c, ax = x0 + 307.1, dx = 307.1 * 0.06, dy = 495.3 * 0.06;
  return `M${(x0 - dx).toFixed(1)},${(520 + dy).toFixed(1)} L${ax.toFixed(1)},24.67 L${(x0 + 614.2 + dx).toFixed(1)},${(520 + dy).toFixed(1)}`;
};
function AMark() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    let t = 0, live = true;
    const vt = (window as unknown as { __frameVT?: Promise<unknown> }).__frameVT;
    Promise.resolve(vt).catch(() => {}).then(() => {
      if (!live) return;
      svg.classList.add("go");
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      t = window.setTimeout(() => {
        svg.querySelectorAll<SVGGElement>("g[data-k]").forEach((g) => {
          const k = Number(g.dataset.k), base = g.querySelector<SVGPathElement>(".l"), w = g.querySelector<SVGPathElement>(".w");
          if (!base || !w || !w.animate) return;
          const col = COLS[(k + 1) % 4];
          w.style.stroke = col;
          w.style.strokeDasharray = "1 0";
          const an = w.animate([{ strokeDasharray: "0 1" }, { strokeDasharray: "1 0" }],
            { duration: 1700, delay: k * 160, easing: "cubic-bezier(.6,0,.2,1)", fill: "backwards" });
          an.onfinish = () => { base.setAttribute("stroke", col); w.style.strokeDasharray = "0 1"; };
        });
      }, 0.25 * 1000 + 3 * 200 + 1500 + 900);
    });
    return () => { live = false; window.clearTimeout(t); };
  }, []);
  return (
    <svg ref={ref} className="ca-a" viewBox="1950 -10 830 545" aria-hidden="true">
      <defs><clipPath id="caclip"><rect x="1900" y="-100" width="1000" height="620" /></clipPath></defs>
      <g clipPath="url(#caclip)" fill="none" strokeLinejoin="miter" strokeMiterlimit={8}>
        {[3, 2, 1, 0].map((c) => (
          <g key={c} data-k={c}>
            <path className="k" d={LEG(c)} pathLength={1} style={{ animationDelay: `${0.25 + c * 0.2}s` }} />
            <path className="l" d={LEG(c)} pathLength={1} stroke={COLS[c]} style={{ animationDelay: `${0.25 + c * 0.2}s` }} />
            <path className="w" d={LEG(c)} pathLength={1} />
          </g>
        ))}
      </g>
    </svg>
  );
}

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
          <div className="ca-head">
            <div>
              <p className="ca-k">For participants</p>
              <h1>FRAME Companion</h1>
            </div>
            <AMark />
          </div>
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
