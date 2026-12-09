"use client";

import { useEffect, useRef } from "react";

/* The four-line A beside the /setup headline, as on the Companion password page:
   it draws in once the page transition has finished, makes one pass of the colours, then rests. */

const COLS = ["#2F2F2F", "#7DB8D6", "#E55934", "#F2B950"];
const LEG = (c: number) => {
  const x0 = 1992.8 + 42 * c, ax = x0 + 307.1, dx = 307.1 * 0.06, dy = 495.3 * 0.06;
  return `M${(x0 - dx).toFixed(1)},${(520 + dy).toFixed(1)} L${ax.toFixed(1)},24.67 L${(x0 + 614.2 + dx).toFixed(1)},${(520 + dy).toFixed(1)}`;
};

export default function AMark() {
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
    <svg ref={ref} className="su-a" viewBox="1950 -10 830 545" aria-hidden="true">
      <defs><clipPath id="suclip"><rect x="1900" y="-100" width="1000" height="620" /></clipPath></defs>
      <g clipPath="url(#suclip)" fill="none" strokeLinejoin="miter" strokeMiterlimit={8}>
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
