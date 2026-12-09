import type { Metadata } from "next";
import type { CSSProperties } from "react";
import AMark from "./AMark";

/* /setup: the step-by-step setup page clients are pointed to from their Setup Package guide.
   Unlisted (not in the site menu) and kept out of search. The video is hosted on Vimeo and embedded here;
   set its Vimeo privacy to "Hide from Vimeo" so it plays without a password.
   The URL is deliberately generic, so later products can add their own setup sections to this page. */

export const metadata: Metadata = {
  title: "Workspace Setup | FRAME",
  description: "Set up your FRAME workspace, step by step.",
  robots: { index: false, follow: false, nocache: true },
};

// h= is the video's private hash from Vimeo's embed code; the video only plays when embedded on frame.institute
const VIDEO = "https://player.vimeo.com/video/1252774375?h=b2d3666901&title=0&byline=0&portrait=0&autopause=0&dnt=1";

/* the four colours of the A, used on the step numbers */
const COLS = ["#2F2F2F", "#7DB8D6", "#E55934", "#F2B950"];

const CSS = `
  body { background: #F6F5F2; }
  .nav-home:hover, .nav-home:focus-visible { background: #2F2F2F !important; color: #F6F5F2 !important; outline: none; }
  .su { min-height: 100vh; box-sizing: border-box; background: #F6F5F2; color: #2F2F2F;
    padding: clamp(112px, 15vh, 168px) 5vw clamp(56px, 9vh, 110px); font-family: 'Red Hat Display', Inter, sans-serif; }
  .su *, .su *::before, .su *::after { box-sizing: border-box; }
  .su-wrap { width: 100%; max-width: 1180px; margin: 0 auto; }
  .su-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 6vw; }
  .su-k { margin: 0 0 20px; font: 500 clamp(14px, 1.1vw, 17px)/1 'Red Hat Display', Inter, sans-serif; letter-spacing: .16em; text-transform: uppercase; color: #6B6862; }
  .su h1 { margin: 0; font: 500 clamp(42px, 5.6vw, 96px)/.94 'Red Hat Display', Inter, sans-serif; letter-spacing: -.01em; text-transform: uppercase; }
  .su-lede { margin: clamp(20px, 3vh, 30px) 0 0; max-width: 44ch; color: #5C5A55; text-wrap: pretty;
    font: 400 clamp(18px, 1.45vw, 23px)/1.5 'Red Hat Display', Inter, sans-serif; }
    .su-a { flex: none; width: clamp(190px, 21vw, 300px); height: auto; overflow: visible; margin-bottom: 4px; }
  .su-a .k { stroke: #F6F5F2; stroke-width: 54; }
  .su-a .l, .su-a .w { stroke-width: 15; }
  .su-a .k, .su-a .l { stroke-dasharray: 1 1; stroke-dashoffset: 1; animation: suDraw 1.5s cubic-bezier(.6,0,.2,1) forwards paused; }
  .su-a.go .k, .su-a.go .l { animation-play-state: running; }   /* starts once the page transition has finished */
  .su-a .w { stroke-dasharray: 0 1; }
  @keyframes suDraw { to { stroke-dashoffset: 0; } }

  /* the video sits in a charcoal frame, so its light title card stands apart from the paper page */
  .su-video { margin-top: clamp(36px, 6vh, 64px); padding: clamp(10px, 1.1vw, 16px); background: #2F2F2F;
    border-radius: clamp(16px, 1.8vw, 26px); box-shadow: 0 30px 70px -40px rgba(47,47,47,.6); }
  .su-screen { position: relative; width: 100%; aspect-ratio: 16 / 9; background: #2F2F2F; border-radius: clamp(6px, .7vw, 10px); overflow: hidden; }
  .su-screen iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
  .su-cap { margin: 14px 2px 0; color: #6B6862; font: 400 15px/1.5 'Red Hat Display', Inter, sans-serif; }

  .su-body { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.7fr); column-gap: 6vw; align-items: start;
    margin-top: clamp(56px, 10vh, 112px); }
  .su-side { position: sticky; top: 110px; }
  .su-card { border: 1px solid #D9D5CC; border-radius: 24px; background: #FBFAF7; padding: clamp(26px, 2.6vw, 38px); }
  .su-card h2, .su-steps-h { margin: 0 0 20px; font: 500 15px/1 'Red Hat Display', Inter, sans-serif; letter-spacing: .16em; text-transform: uppercase; color: #6B6862; }
  .su-need { margin: 0; padding: 0; list-style: none; }
  .su-need li { padding: 16px 0; border-top: 1px solid #E6E2D9; }
  .su-need li:first-child { padding-top: 0; border-top: 0; }
  .su-need b { display: block; margin-bottom: 4px; font: 500 18px/1.35 'Red Hat Display', Inter, sans-serif; color: #2F2F2F; }
  .su-need span { display: block; color: #5C5A55; font: 400 16px/1.5 'Red Hat Display', Inter, sans-serif; }
  .su-help { margin: 22px 0 0; padding-top: 20px; border-top: 1px solid #D9D5CC; color: #5C5A55; font: 400 16px/1.5 'Red Hat Display', Inter, sans-serif; }
  .su a { color: #2F2F2F; text-decoration: underline; text-decoration-color: #B9B4A9; text-underline-offset: 3px; }
  .su a:hover, .su a:focus-visible { text-decoration-color: #2F2F2F; outline: none; }

  .su-steps { margin: 0; padding: 0; list-style: none; border-bottom: 1px solid #D9D5CC; }
  .su-steps li { display: grid; grid-template-columns: clamp(56px, 5vw, 76px) minmax(0, 1fr); padding: clamp(22px, 3vh, 30px) 0; border-top: 1px solid #D9D5CC; }
  .su-n { position: relative; padding-top: 6px; font: 500 17px/1 'Red Hat Display', Inter, sans-serif; letter-spacing: .14em; color: #6B6862; }
  .su-n::before { content: ""; display: block; width: 22px; height: 3px; margin-bottom: 12px; background: var(--c); }
  .su-steps h3 { margin: 0 0 8px; font: 500 clamp(21px, 1.75vw, 28px)/1.2 'Red Hat Display', Inter, sans-serif; letter-spacing: -.005em; }
  .su-steps p { margin: 0; max-width: 56ch; color: #5C5A55; font: 400 clamp(17px, 1.2vw, 19px)/1.6 'Red Hat Display', Inter, sans-serif; }
  .su-steps strong { font-weight: 500; color: #2F2F2F; }
  .ui { display: inline-block; padding: 0 7px; border: 1px solid #D9D5CC; border-radius: 5px; background: #FBFAF7;
    font: 500 .88em/1.6 'Red Hat Display', Inter, sans-serif; color: #2F2F2F; white-space: nowrap; }

  @media (max-width: 860px) {
    .su-body { grid-template-columns: 1fr; row-gap: 48px; }
    .su-a { width: clamp(120px, 20vw, 170px); }
    .su-side { position: static; }
  }
  @media (max-width: 600px) {
    .su { padding-top: 104px; padding-left: 6vw; padding-right: 6vw; }
    .su-a { display: none; }
    .su h1 { font-size: clamp(36px, 11vw, 52px); }
    .su-video { padding: 8px; border-radius: 14px; box-shadow: none; }
    .su-screen { border-radius: 6px; }
    .su-steps li { grid-template-columns: 48px minmax(0, 1fr); }
  }
  @media (prefers-reduced-motion: reduce) { .su-a .k, .su-a .l { animation: none; stroke-dashoffset: 0; } }
`;


const NEED: { t: string; h: string }[] = [
  {"t": "The Claude desktop app", "h": "Download it from <a href=\"https://claude.ai/download\">claude.ai/download</a> and sign in. A paid plan (Pro or higher) is recommended."},
  {"t": "Your Setup Package", "h": "The zip file you received after completing FRAME."},
];

const STEPS: { t: string; h: string }[] = [
  {"t": "Open Claude", "h": "Open the Claude desktop app. In the left sidebar, hover over <span class=\"ui\">Projects</span> and click the <span class=\"ui\">+</span> that appears to create a new project."},
  {"t": "Create the Project", "h": "Name the project <strong>FRAME Personas</strong>, leave the other two fields blank, and click <span class=\"ui\">Create project</span>."},
  {"t": "Add the Instructions", "h": "Open the <span class=\"ui\">Context</span> tab on the right and click <span class=\"ui\">Instructions</span>. Copy everything in <strong>Project_Instructions.txt</strong> from your Setup Package, paste it into the box, and save."},
  {"t": "Upload the Files", "h": "Back in the <span class=\"ui\">Context</span> tab, open the <strong>Project Files</strong> folder in your Setup Package, select every file, and drag them into the box labeled <strong>Drag files in</strong>, or click <span class=\"ui\">Upload files</span>."},
  {"t": "Start a Chat", "h": "Start a chat inside the Project and paste the test question from your setup guide. If the answer names each person&rsquo;s Need, you&rsquo;re set."},
];

export default function SetupPage() {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Red+Hat+Display:wght@400;500&display=swap" />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main className="su">
        <div className="su-wrap">
          <header className="su-head">
            <div>
              <p className="su-k">FRAME Personas</p>
              <h1>Set Up Your<br />Workspace</h1>
              <p className="su-lede">
                Watch the video or follow the step-by-step instructions below to set up your FRAME Personas workspace.
                Before you begin, download and unzip your Setup Package.
              </p>
            </div>
            <AMark />
          </header>

          <div className="su-video">
            <div className="su-screen">
              <iframe
                src={VIDEO}
                title="FRAME Personas workspace setup"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>

          <div className="su-body">
            <aside className="su-side">
              <div className="su-card">
                <h2>Before you start</h2>
                <ul className="su-need">
                  {NEED.map((n) => (
                    <li key={n.t}><b>{n.t}</b><span dangerouslySetInnerHTML={{ __html: n.h }} /></li>
                  ))}
                </ul>
                <p className="su-help">
                  Questions? Email <a href="mailto:support@frame.institute">support@frame.institute</a>.
                </p>
              </div>
            </aside>
            <section>
              <h2 className="su-steps-h">Five steps</h2>
              <ol className="su-steps">
                {STEPS.map((s, i) => (
                  <li key={s.t}>
                    <div className="su-n" style={{ "--c": COLS[i % 4] } as CSSProperties}>0{i + 1}</div>
                    <div>
                      <h3>{s.t}</h3>
                      <p dangerouslySetInnerHTML={{ __html: s.h }} />
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
