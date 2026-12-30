export function daysSinceDelivery(request) {
  return (Date.parse(request.requested) - Date.parse(request.delivered)) / 86_400_000;
}

export function decide(request) {
  if (request.finalSale) {
    return { status: "Rejected", reason: "Final sale item" };
  }
  if (daysSinceDelivery(request) > 30) {
    return { status: "Rejected", reason: "More than 30 days after delivery" };
  }
  if (request.amount > 500) {
    return { status: "Needs manager", reason: "Amount over $500" };
  }
  return { status: "Approved", reason: "Within 30 days and $500 limit" };
}
