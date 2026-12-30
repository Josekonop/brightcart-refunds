import { requests } from "./data.js";
import { daysSinceDelivery, decide } from "./policy.js";

const money = (n) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const decided = requests.map((r) => ({ ...r, ...decide(r) }));

function renderSummary() {
  const approved = decided.filter((r) => r.status === "Approved");
  const total = approved.reduce((sum, r) => sum + r.amount, 0);
  document.getElementById("summary").innerHTML = `
    <div class="card approved"><span>Approved automatically</span><strong>${money(total)}</strong><small>${approved.length} requests</small></div>`;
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
        <td><b class="badge approved">${r.status}</b></td>
      </tr>`)
    .join("");
}

renderSummary();
renderTable();
