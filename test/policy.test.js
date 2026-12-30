import test from "node:test";
import assert from "node:assert/strict";
import { daysSinceDelivery, decide } from "../policy.js";

const request = { amount: 80, delivered: "2026-11-25", requested: "2026-11-30", finalSale: false };

test("counts days between delivery and request", () => {
  assert.equal(daysSinceDelivery(request), 5);
});

test("approves a normal request", () => {
  assert.equal(decide(request).status, "Approved");
});
