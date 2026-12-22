export function formatInrFromMinor(minor: number | null | undefined): string {
  if (minor == null || Number.isNaN(minor)) {
    return "";
  }
  const amount = minor / 100;
  return `Rs. ${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}