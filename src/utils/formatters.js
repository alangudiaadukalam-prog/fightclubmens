/**
 * Format numeric rupee amount matching the reference display: e.g., Rs.899.00, Rs.1,399.00
 */
export function formatPrice(amount) {
  const num = Number(amount || 0);
  const formatted = num.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `Rs.${formatted}`;
}

export function generateDemoOrderNumber() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `FC-${y}${m}${d}-${rand}`;
}
