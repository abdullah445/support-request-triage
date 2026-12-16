import test from "node:test";
import assert from "node:assert/strict";
import { triageRequest } from "../server/triage.js";

test("urgent site-down requests go to engineering", () => {
  const result = triageRequest({ message: "Website down, critical error on homepage" });
  assert.equal(result.category, "site-down");
  assert.equal(result.priority, "urgent");
  assert.equal(result.owner, "engineering");
});

test("checkout failures are payments, high priority", () => {
  const result = triageRequest({ message: "WooCommerce checkout payment failed in Stripe" });
  assert.equal(result.category, "payments");
  assert.equal(result.priority, "high");
});

test("unknown requests stay general with low confidence", () => {
  const result = triageRequest({ message: "Can we talk about an idea?" });
  assert.equal(result.category, "general");
  assert.equal(result.confidence, 0.35);
});

test("empty messages are rejected", () => {
  assert.throws(() => triageRequest({ message: "  " }), /message is required/);
});
