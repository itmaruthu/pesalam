// Try the app on a real phone: npm run phone, then scan the QR code (same Wi-Fi).
// Phone browsers only open the microphone on https pages, so this serves a build over
// https with a self-signed certificate. The phone warns about it once.
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { createServer } from "node:https";
import { networkInterfaces } from "node:os";
import { dirname, extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { toQR } from "toqr";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const cache = join(root, "node_modules/.cache/pesalam-phone");
const site = join(cache, "site");
const port = 8443;
const base = "/pesalam";

const all = Object.entries(networkInterfaces()).flatMap(([name, list]) => (list ?? []).map((a) => ({ name, ...a })));
const ip = all.filter((a) => a.family === "IPv4" && !a.internal && /^(192\.168|10|172\.(1[6-9]|2\d|3[01]))\./.test(a.address))
  .sort((a, b) => Number(b.name.startsWith("en")) - Number(a.name.startsWith("en")))[0]?.address;
if (!ip) throw new Error("No Wi-Fi address found. Connect this computer to the same Wi-Fi as the phone.");

const env = existsSync(join(root, ".env")) ? readFileSync(join(root, ".env"), "utf8") : "";
const backend = (process.env.EXPO_PUBLIC_API_URL ?? env.match(/^EXPO_PUBLIC_API_URL=["']?([^"'\s]+)/m)?.[1])?.replace(/\/+$/, "");
if (!backend) throw new Error("EXPO_PUBLIC_API_URL is missing from .env");

mkdirSync(cache, { recursive: true });
const key = join(cache, `${ip}.key`), cert = join(cache, `${ip}.crt`);
if (!existsSync(cert)) {
  execFileSync("openssl", ["req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "90", "-keyout", key, "-out", cert,
    "-subj", "/CN=Pesalam phone test", "-addext", `subjectAltName=IP:${ip},DNS:localhost`], { stdio: "ignore" });
}

console.log("Building the app…");
const origin = `https://${ip}:${port}`;
const built = spawnSync("npx", ["expo", "export", "--platform", "web", "--output-dir", site], {
  cwd: root, stdio: "inherit",
  // The page calls this server, which passes voice requests on. That keeps the backend's origin rules unchanged.
  env: { ...process.env, EXPO_NO_TELEMETRY: "1", EXPO_PUBLIC_API_URL: origin },
});
if (built.status !== 0) process.exit(built.status ?? 1);

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".json": "application/json", ".css": "text/css",
  ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon", ".ttf": "font/ttf", ".mp3": "audio/mpeg", ".wav": "audio/wav" };

async function voice(req, res, path) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    if ((size += chunk.length) > 10_000_000) return res.writeHead(413).end();
    chunks.push(chunk);
  }
  const reply = await fetch(backend + path, {
    method: "POST", headers: { "Content-Type": req.headers["content-type"] ?? "application/json" }, body: Buffer.concat(chunks),
  });
  console.log(`${path} ${reply.status}`);
  res.writeHead(reply.status, { "Content-Type": reply.headers.get("content-type") ?? "application/json" });
  res.end(Buffer.from(await reply.arrayBuffer()));
}

createServer({ key: readFileSync(key), cert: readFileSync(cert) }, async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, origin).pathname);
    if (req.method === "POST" && (path === "/api/tts" || path === "/api/stt")) return await voice(req, res, path);
    if (req.method !== "GET") return res.writeHead(405).end();
    if (path === "/") return res.writeHead(302, { Location: `${base}/` }).end();
    let file = resolve(site, "." + (path.startsWith(`${base}/`) ? path.slice(base.length) : path));
    if (!file.startsWith(site + sep) || !extname(file)) file = join(site, "index.html");
    if (!existsSync(file)) return res.writeHead(404).end();
    res.writeHead(200, { "Content-Type": TYPES[extname(file)] ?? "application/octet-stream", "Cache-Control": "no-cache" });
    res.end(readFileSync(file));
  } catch (error) {
    console.error(error.message);
    if (!res.headersSent) res.writeHead(502);
    res.end();
  }
}).listen(port, () => {
  const cells = toQR(origin), n = Math.sqrt(cells.length);
  const at = (x, y) => x >= 0 && y >= 0 && x < n && y < n && cells[y * n + x];
  let art = "";
  for (let y = -2; y < n + 2; y += 2) {
    for (let x = -2; x < n + 2; x++) art += at(x, y) ? (at(x, y + 1) ? " " : "▄") : at(x, y + 1) ? "▀" : "█";
    art += "\n";
  }
  console.log(`\n${art}\nOn your phone (same Wi-Fi): ${origin}\nAnyone on this Wi-Fi can open it while this runs. Press Ctrl+C to stop.`);
});
