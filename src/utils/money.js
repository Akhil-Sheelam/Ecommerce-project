export function formatMoney(amountCents = 0) {
  return `$${(amountCents / 100).toFixed(2)}`;
}