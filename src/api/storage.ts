export function readData<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeData<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

export const delay = (ms = 500) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));


export function maybeFail(): void {
  if (localStorage.getItem("simulate_error") === "1") {
    throw new Error("خطای شبکه (شبیه‌سازی‌شده). لطفاً دوباره تلاش کنید.");
  }
}