import { NextResponse, type NextRequest } from "next/server";

/* Password gate for the Companion (/companion and the file under it).
   Passwords live in the Vercel environment variable COMPANION_PASSWORDS, comma-separated, one per
   cohort or client team. Change or remove one there and anyone who used it is signed out.
   If the variable is not set, the Companion stays open, so a missing setting never locks people out. */

const COOKIE = "frame_companion";

async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function middleware(req: NextRequest) {
  const list = (process.env.COMPANION_PASSWORDS || "").split(",").map((p) => p.trim()).filter(Boolean);
  if (!list.length) return NextResponse.next();

  const token = req.cookies.get(COOKIE)?.value;
  if (token) {
    const valid = await Promise.all(list.map((p) => sha256("frame-companion:" + p)));
    if (valid.includes(token)) return NextResponse.next();
  }

  const url = req.nextUrl.clone();
  url.pathname = "/companion-access";
  url.search = `?next=${encodeURIComponent(req.nextUrl.pathname)}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/companion", "/companion/:path*"] };
