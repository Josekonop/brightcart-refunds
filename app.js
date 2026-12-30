import { requests } from "./data.js";
import { daysSinceDelivery, decide } from "./policy.js";

const money = (n) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const STATUSES = [
  { status: "Approved", cls: "approved" },
  { status: "Needs manager", cls: "manager" },
  { status: "Rejected", cls: "rejected" },
];

const statusClass = (status) => STATUSES.find((s) => s.status === status)?.cls ?? "";

const decided = requests.map((r) => ({ ...r, ...decide(r) }));

function renderSummary() {
  document.getElementById("summary").innerHTML = STATUSES.map(({ status, cls }) => {
    const matching = decided.filter((r) => r.status === status);
    const total = matching.reduce((sum, r) => sum + r.amount, 0);
    const countLabel = `${matching.length} ${matching.length === 1 ? "request" : "requests"}`;
    return `<div class="card ${cls}"><span>${status}</span><strong>${money(total)}</strong><small>${countLabel}</small></div>`;
  }).join("");
}

function renderTable() {
  document.getElementById("rows").innerHTML = decided
    .map((r) => `
      <tr>
        <td>${r.id}</td>
        <td>${r.customer}</td>
        <td>${r.item}${r.finalSale ? ' <em>Final sale</em>' : ""}</td>
        <td>${money(r.amount)}</td>
        <td>${daysSinceDelivery(r)}</td>
        <td><b class="badge ${statusClass(r.status)}">${r.status}</b></td>
        <td>${r.reason}</td>
      </tr>`)
    .join("");
}

renderSummary();
renderTable();
