// Lets a phone browser that opened the app by Wi-Fi address reach the voice server, which only accepts known sites.
const { getDefaultConfig } = require("expo/metro-config");
const https = require("node:https");
const http = require("node:http");

const config = getDefaultConfig(__dirname);
const target = (process.env.EXPO_PUBLIC_API_URL || "").replace(/["'\s]/g, "").replace(/\/+$/, "");
const inner = config.server.enhanceMiddleware;
config.server.enhanceMiddleware = (middleware, server) => {
  const next = inner ? inner(middleware, server) : middleware;
  return (req, res, done) => {
    if (!target || !/^\/api\/(tts|stt|chat|secret)$/.test(req.url)) return next(req, res, done);
    const headers = { "content-type": req.headers["content-type"] || "application/json" };
    if (req.headers["content-length"]) headers["content-length"] = req.headers["content-length"];
    const out = (target.startsWith("https") ? https : http).request(target + req.url, { method: req.method, headers }, (r) => {
      res.writeHead(r.statusCode || 502, { "content-type": r.headers["content-type"] || "application/json" });
      r.pipe(res);
    });
    out.on("error", () => { res.writeHead(502); res.end(); });
    req.pipe(out);
  };
};
module.exports = config;
