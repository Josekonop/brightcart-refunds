import { requests } from "./data.js";
import { daysSinceDelivery, decide } from "./policy.js";

const money = (n) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const decided = requests.map((r) => ({ ...r, ...decide(r) }));

const STATUSES = [
  { status: "Approved", label: "Approved automatically", style: "approved" },
  { status: "Needs manager", label: "Needs manager", style: "manager" },
  { status: "Rejected", label: "Rejected", style: "rejected" },
];
const styleOf = (status) => STATUSES.find((s) => s.status === status).style;

function renderSummary() {
  document.getElementById("summary").innerHTML = STATUSES.map(({ status, label, style }) => {
    const matching = decided.filter((r) => r.status === status);
    const total = matching.reduce((sum, r) => sum + r.amount, 0);
    return `<div class="card ${style}"><span>${label}</span><strong>${money(total)}</strong><small>${matching.length} requests</small></div>`;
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
        <td><b class="badge ${styleOf(r.status)}">${r.status}</b></td>
        <td>${r.reason}</td>
      </tr>`)
    .join("");
}

renderSummary();
renderTable();
