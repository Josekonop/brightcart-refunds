import test from "node:test";
import assert from "node:assert/strict";
import { requests } from "../data.js";
import { daysSinceDelivery, decide } from "../policy.js";

const request = { amount: 80, delivered: "2026-11-25", requested: "2026-11-30", finalSale: false };

test("counts days between delivery and request", () => {
  assert.equal(daysSinceDelivery(request), 5);
});

test("approves a normal request", () => {
  const decision = decide(request);
  assert.equal(decision.status, "Approved");
  assert.ok(decision.reason);
});

test("rejects final sale items", () => {
  const decision = decide({ ...request, finalSale: true });
  assert.equal(decision.status, "Rejected");
  assert.equal(decision.reason, "Final sale item");
});

test("rejects final sale items before checking days or amount", () => {
  const decision = decide({
    amount: 1400,
    delivered: "2026-10-01",
    requested: "2026-11-30",
    finalSale: true,
  });
  assert.equal(decision.status, "Rejected");
  assert.equal(decision.reason, "Final sale item");
});

test("rejects requests made more than 30 days after delivery", () => {
  const decision = decide({ ...request, delivered: "2026-10-30", requested: "2026-11-30" });
  assert.equal(decision.status, "Rejected");
  assert.equal(decision.reason, "More than 30 days after delivery");
});

test("approves requests made exactly 30 days after delivery", () => {
  const decision = decide({ ...request, delivered: "2026-10-31", requested: "2026-11-30" });
  assert.equal(daysSinceDelivery({ ...request, delivered: "2026-10-31", requested: "2026-11-30" }), 30);
  assert.equal(decision.status, "Approved");
  assert.ok(decision.reason);
});

test("rejects requests over 30 days even when amount is over $500", () => {
  const decision = decide({
    amount: 1800,
    delivered: "2026-10-01",
    requested: "2026-11-30",
    finalSale: false,
  });
  assert.equal(decision.status, "Rejected");
  assert.equal(decision.reason, "More than 30 days after delivery");
});

test("sends amounts over $500 to a manager", () => {
  const decision = decide({ ...request, amount: 501 });
  assert.equal(decision.status, "Needs manager");
  assert.equal(decision.reason, "Amount over $500");
});

test("approves amounts of exactly $500", () => {
  const decision = decide({ ...request, amount: 500 });
  assert.equal(decision.status, "Approved");
  assert.ok(decision.reason);
});

test("produces expected totals for sample data", () => {
  const totals = { Approved: 0, "Needs manager": 0, Rejected: 0 };
  for (const r of requests) {
    const { status } = decide(r);
    totals[status] += r.amount;
  }
  assert.deepEqual(totals, {
    Approved: 1250,
    "Needs manager": 2150,
    Rejected: 3440,
  });
});
