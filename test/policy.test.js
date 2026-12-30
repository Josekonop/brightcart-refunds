import test from "node:test";
import assert from "node:assert/strict";
import { requests } from "../data.js";
import { daysSinceDelivery, decide } from "../policy.js";

const request = { amount: 80, delivered: "2026-11-25", requested: "2026-11-30", finalSale: false };

test("counts days between delivery and request", () => {
  assert.equal(daysSinceDelivery(request), 5);
});

test("approves a normal request", () => {
  assert.equal(decide(request).status, "Approved");
});

const cases = [
  ["approves exactly 30 days", { delivered: "2026-10-31" }, "Approved"],
  ["rejects 31 days", { delivered: "2026-10-30" }, "Rejected"],
  ["approves exactly $500", { amount: 500 }, "Approved"],
  ["sends amounts over $500 to a manager", { amount: 501 }, "Needs manager"],
  ["rejects final sale items", { finalSale: true }, "Rejected"],
  ["rejects a final sale item over $500", { finalSale: true, amount: 1400 }, "Rejected"],
  ["rejects a late request over $500", { delivered: "2026-10-01", amount: 1800 }, "Rejected"],
];

for (const [name, changes, status] of cases) {
  test(name, () => assert.equal(decide({ ...request, ...changes }).status, status));
}

test("sample data totals match the policy", () => {
  const totals = {};
  for (const r of requests) {
    const { status } = decide(r);
    totals[status] ??= { count: 0, amount: 0 };
    totals[status].count += 1;
    totals[status].amount += r.amount;
  }
  assert.deepEqual(totals, {
    Approved: { count: 4, amount: 1250 },
    Rejected: { count: 4, amount: 3440 },
    "Needs manager": { count: 2, amount: 2150 },
  });
});
