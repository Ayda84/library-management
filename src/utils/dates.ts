const DAY = 24 * 60 * 60 * 1000;

export function getDaysLeft(dueAt: string): number {
  return Math.ceil((new Date(dueAt).getTime() - Date.now()) / DAY);
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

export type LoanState = { text: string; tone: "ok" | "warn" | "late" };

export function getLoanState(dueAt: string): LoanState {
  const days = getDaysLeft(dueAt);
  const n = Math.abs(days).toLocaleString("fa-IR");

  if (days < 0) return { text: `${n} روز دیرکرد`, tone: "late" };
  if (days === 0) return { text: `امروز اخرین مهلت است`, tone: "warn" };
  if (days <= 3)
    return { text: `${n} روز تا موعد بیشتر نمانده است`, tone: "warn" };
  return { text: `${n} روز تا موعد`, tone: "ok" };
}
