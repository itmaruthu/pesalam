import { describe, it } from "node:test";
import assert from "node:assert/strict";
import worker, { type Env } from "../src/index.ts";

const env: Env = {
  SARVAM_API_KEY: "test-key",
  ALLOWED_ORIGIN: "https://itmaruthu.github.io",
};

describe("Pesalam Cloudflare Worker proxy", () => {
  it("returns health check on GET /", async () => {
    const res = await worker.fetch(new Request("https://api.example.com/"), env);
    assert.equal(res.status, 200);
    const body = (await res.json()) as { ok: boolean; service: string };
    assert.equal(body.ok, true);
    assert.equal(body.service, "pesalam-api");
  });

  it("enforces ALLOWED_ORIGIN on CORS", async () => {
    const okRes = await worker.fetch(
      new Request("https://api.example.com/", { headers: { Origin: "https://itmaruthu.github.io" } }),
      env
    );
    assert.equal(okRes.headers.get("Access-Control-Allow-Origin"), "https://itmaruthu.github.io");

    const blockedRes = await worker.fetch(
      new Request("https://api.example.com/", { headers: { Origin: "https://evil.example.com" } }),
      env
    );
    assert.equal(blockedRes.headers.get("Access-Control-Allow-Origin"), null);
  });

  it("returns 404 on unknown routes", async () => {
    const res = await worker.fetch(new Request("https://api.example.com/unknown", { method: "POST" }), env);
    assert.equal(res.status, 404);
  });

  it("validates TTS input (empty, malformed JSON, >480 chars)", async () => {
    const badJson = await worker.fetch(
      new Request("https://api.example.com/api/tts", { method: "POST", body: "{not-json" }),
      env
    );
    assert.equal(badJson.status, 400);

    const emptyText = await worker.fetch(
      new Request("https://api.example.com/api/tts", {
        method: "POST",
        body: JSON.stringify({ text: "   " }),
      }),
      env
    );
    assert.equal(emptyText.status, 400);

    const tooLong = await worker.fetch(
      new Request("https://api.example.com/api/tts", {
        method: "POST",
        body: JSON.stringify({ text: "அ".repeat(481) }),
      }),
      env
    );
    assert.equal(tooLong.status, 400);
  });

  it("rejects oversized audio uploads (>2MB) with 413", async () => {
    const fd = new FormData();
    const bigBlob = new Blob([new Uint8Array(2 * 1024 * 1024 + 1)], { type: "audio/webm" });
    fd.append("file", bigBlob, "speech.webm");
    const res = await worker.fetch(
      new Request("https://api.example.com/api/stt", { method: "POST", body: fd }),
      env
    );
    assert.equal(res.status, 413);
  });

  it("rate limits after 30 requests per minute from the same IP", async () => {
    const ip = "203.0.113.42";
    let lastStatus = 200;
    for (let i = 0; i < 31; i++) {
      const res = await worker.fetch(
        new Request("https://api.example.com/unknown", {
          method: "POST",
          headers: { "CF-Connecting-IP": ip },
        }),
        env
      );
      lastStatus = res.status;
    }
    assert.equal(lastStatus, 429);
  });
});
