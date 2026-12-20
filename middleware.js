import { NextResponse } from "next/server";

export const COOKIE = "fisch_auth";

async function token(pw) {
  const data = new TextEncoder().encode("aaron-fisch-ticker:" + pw);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function middleware(req) {
  const { pathname } = req.nextUrl;
  const pw = process.env.SITE_PASSWORD;

  if (pathname === "/api/login" && req.method === "POST") {
    const form = await req.formData();
    const given = String(form.get("password") || "");
    if (pw && given === pw) {
      const res = NextResponse.redirect(new URL("/", req.url), 303);
      res.cookies.set(COOKIE, await token(pw), {
        httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 30,
      });
      return res;
    }
    return NextResponse.redirect(new URL("/login?falsch=1", req.url), 303);
  }

  if (pathname === "/api/logout") {
    const res = NextResponse.redirect(new URL("/login", req.url), 303);
    res.cookies.delete(COOKIE);
    return res;
  }

  if (pathname === "/login") return NextResponse.next();

  const c = req.cookies.get(COOKIE)?.value;
  if (pw && c && c === (await token(pw))) {
    const res = NextResponse.next();
    res.headers.set("Cache-Control", "private, no-store");
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  }
  const url = new URL("/login", req.url);
  return NextResponse.redirect(url, 307);
}

// Alles schützen, auch Videos und JS-Chunks
export const config = { matcher: ["/((?!favicon.ico).*)"] };
