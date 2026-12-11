import INDEX_HTML from "../public/index.html";
import STYLES_CSS from "../public/styles.css";
import APP_JS from "../public/app.js.txt";
import CONTENT_JS from "../public/content.js.txt";

const VERSION = "1.0";
const FILES: Record<string, [string, string]> = {
  "/": [INDEX_HTML, "text/html; charset=utf-8"],
  "/index.html": [INDEX_HTML, "text/html; charset=utf-8"],
  "/styles.css": [STYLES_CSS, "text/css; charset=utf-8"],
  "/app.js": [APP_JS, "application/javascript; charset=utf-8"],
  "/content.js": [CONTENT_JS, "application/javascript; charset=utf-8"],
};

const SECURITY_HEADERS = {
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
  "content-security-policy":
    "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'",
};

export default {
  async fetch(request: Request): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === "/version") return Response.json({ app: "solat", version: VERSION });
    const f = FILES[pathname];
    if (!f) return Response.redirect(new URL("/", request.url).toString(), 302);
    return new Response(f[0], {
      headers: { "content-type": f[1], "cache-control": "public, max-age=300", ...SECURITY_HEADERS },
    });
  },
} satisfies ExportedHandler;
