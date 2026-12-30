export function daysSinceDelivery(request) {
  return (Date.parse(request.requested) - Date.parse(request.delivered)) / 86_400_000;
}

export function decide(request) {
  return { status: "Approved" };
}
