export const REFUND_WINDOW_DAYS = 30;
export const MANAGER_APPROVAL_ABOVE = 500;

export function daysSinceDelivery(request) {
  return (Date.parse(request.requested) - Date.parse(request.delivered)) / 86_400_000;
}

export function decide(request) {
  if (request.finalSale) {
    return { status: "Rejected", reason: "Final sale item" };
  }
  if (daysSinceDelivery(request) > REFUND_WINDOW_DAYS) {
    return { status: "Rejected", reason: `More than ${REFUND_WINDOW_DAYS} days since delivery` };
  }
  if (request.amount > MANAGER_APPROVAL_ABOVE) {
    return { status: "Needs manager", reason: `Amount is over $${MANAGER_APPROVAL_ABOVE}` };
  }
  return { status: "Approved", reason: "Meets refund policy" };
}
