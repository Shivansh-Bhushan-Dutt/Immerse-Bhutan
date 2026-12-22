import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import type { AddressInfo } from "node:net";
import { createApp } from "../src/app.js";

test("forms validate input, persist real records, and report storage failures", async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), "immerse-bhutan-test-"));
  const server = createApp(directory).listen(0, "127.0.0.1");
  await once(server, "listening");
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const post = (endpoint: string, values: unknown) => fetch(`${base}/api/${endpoint}`, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values),
  });
  try {
    assert.equal((await fetch(`${base}/api/health`)).status, 200);
    const enquiry = { name: "Test Traveller", email: "TEST@example.com", phone: "+91 99999 99999", country: "India", message: "A cultural journey for two travellers.", type: "journey", preferredDate: "2027-03-15", travellers: 2, consent: true, newsletter: true, website: "" };
    const success = await post("enquiries", enquiry);
    assert.equal(success.status, 201);
    const result = await success.json() as { id: string };
    const record = JSON.parse((await readFile(path.join(directory, "enquiries.jsonl"), "utf8")).trim());
    assert.equal(record.id, result.id);
    assert.equal(record.email, "test@example.com");
    assert.equal(record.travellers, 2);
    assert.equal(record.newsletter, true);
    assert.equal(record.website, undefined);
    assert.equal((await post("enquiries", { ...enquiry, type: "general", country: undefined, preferredDate: undefined, travellers: undefined, newsletter: false })).status, 201);
    const generalRecord = JSON.parse((await readFile(path.join(directory, "enquiries.jsonl"), "utf8")).trim().split("\n")[1]);
    assert.equal(generalRecord.type, "general");
    assert.equal(generalRecord.newsletter, false);
    assert.equal(generalRecord.preferredDate, undefined);
    assert.equal(generalRecord.country, undefined);
    assert.equal((await post("enquiries", { ...enquiry, consent: false })).status, 400);
    assert.equal((await post("enquiries", { ...enquiry, newsletter: "yes" })).status, 400);
    assert.equal((await post("enquiries", { ...enquiry, travellers: undefined })).status, 400);
    assert.equal((await post("enquiries", { ...enquiry, country: undefined })).status, 400);
    assert.equal((await post("enquiries", { ...enquiry, type: "trade", country: undefined })).status, 400);
    assert.equal((await post("enquiries", { ...enquiry, preferredDate: "2027-02-30" })).status, 400);
    assert.equal((await post("enquiries", { ...enquiry, website: "spam.example" })).status, 400);
    assert.equal((await post("newsletter", { email: "invalid", consent: true })).status, 400);
    assert.equal((await post("newsletter", { email: "reader@example.com", consent: false })).status, 400);
    assert.equal((await post("newsletter", { email: "reader@example.com", consent: true })).status, 201);
    assert.equal(JSON.parse((await readFile(path.join(directory, "newsletter.jsonl"), "utf8")).trim()).email, "reader@example.com");
    assert.equal((await post("enquiries", { ...enquiry, message: "x".repeat(20000) })).status, 413);
    assert.equal((await fetch(`${base}/api/missing`)).status, 404);
    assert.equal((await readFile(path.join(directory, "enquiries.jsonl"), "utf8")).trim().split("\n").length, 2);

    const failedServer = createApp(path.join(directory, "enquiries.jsonl", "cannot-be-a-folder")).listen(0, "127.0.0.1");
    await once(failedServer, "listening");
    try {
      const failed = await fetch(`http://127.0.0.1:${(failedServer.address() as AddressInfo).port}/api/newsletter`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: "reader@example.com", consent: true }),
      });
      assert.equal(failed.status, 500);
    } finally { await new Promise<void>((resolve) => failedServer.close(() => resolve())); }
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    await rm(directory, { recursive: true, force: true });
  }
});
