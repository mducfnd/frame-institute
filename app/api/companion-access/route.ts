import { NextResponse } from "next/server";

export const runtime = "edge";

/* Checks a Companion password and, if it matches one in COMPANION_PASSWORDS, sets a 90-day cookie. */

async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function POST(req: Request) {
  let password = "";
  try {
    const body = await req.json();
    password = String(body?.password || "").trim();
  } catch {
    /* empty or malformed body */
  }
  const list = (process.env.COMPANION_PASSWORDS || "").split(",").map((p) => p.trim()).filter(Boolean);
  // a short pause on every attempt makes guessing slow
  await new Promise((r) => setTimeout(r, 600));
  const ok = !list.length || (password !== "" && list.some((p) => p.toLowerCase() === password.toLowerCase()));
  if (!ok) return NextResponse.json({ ok: false }, { status: 401 });

  const match = list.find((p) => p.toLowerCase() === password.toLowerCase()) || "";
  const res = NextResponse.json({ ok: true });
  if (match) {
    res.cookies.set("frame_companion", await sha256("frame-companion:" + match), {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 90,
    });
  }
  return res;
}
