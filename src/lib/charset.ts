export const CHARS = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-:/.'+";

export function pad(s: string, n: number) {
  s = (s ?? "").toUpperCase();
  if (s.length >= n) return s.slice(0, n);
  return s + " ".repeat(n - s.length);
}

export function safeChar(c: string) {
  const upper = (c ?? " ").toUpperCase();
  return CHARS.includes(upper) ? upper : " ";
}
