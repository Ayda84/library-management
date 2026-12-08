import type { Loan } from "../types";
import { delay, readData, writeData,maybeFail } from "./storage";
import { readBooks, saveBooks } from "./books";

const KEY = "library_loans";

export const MAX_ACTIVE_LOANS = 3;
export const LOAN_DAYS = 14;

export const LIBRARY_CHANGED = "library:changed";

function notifyChange() {
  window.dispatchEvent(new Event(LIBRARY_CHANGED));
}

export function readLoans(): Loan[] {
  return readData<Loan[]>(KEY, []);
}

export async function getLoans(): Promise<Loan[]> {
  await delay(300);
  return readLoans();
}

export async function borrowBook(
  bookId: string,
  userId: string
): Promise<Loan> {
  await delay(600);
  maybeFail();

  const books = readBooks();
  const loans = readLoans();

  //   if book not found
  const book = books.find((b) => b.id === bookId);
  if (!book) throw new Error("کتاب پیدا نشد.");

  //   if not available
  if (book.availableCopies <= 0) {
    throw new Error("موجودی این کتاب تمام شده است.");
  }

  //   active loans
  const active = loans.filter(
    (l) => l.userId === userId && l.returnedAt === null
  );

  //   max active
  if (active.length >= MAX_ACTIVE_LOANS) {
    throw new Error(
      `حداکثر ${MAX_ACTIVE_LOANS} کتاب را می‌توانید هم‌زمان امانت داشته باشید.`
    );
  }

  //   same loans
  if (active.some((l) => l.bookId === bookId)) {
    throw new Error("یک نسخه از این کتاب هم‌اکنون نزد شماست.");
  }

  const now = new Date();
  const due = new Date(now);
  due.setDate(due.getDate() + LOAN_DAYS);

  const loan: Loan = {
    id: crypto.randomUUID(),
    bookId,
    userId,
    borrowedAt: now.toISOString(),
    dueAt: due.toISOString(),
    returnedAt: null,
  };

  writeData(KEY, [...loans, loan]);
  saveBooks(
    books.map((b) =>
      b.id === bookId ? { ...b, availableCopies: b.availableCopies - 1 } : b
    )
  );

  notifyChange();
  return loan;
}

// return book
export async function returnBook(loanId: string): Promise<void> {
  await delay(600);

  const loans = readLoans();
  const loan = loans.find((l) => l.id == loanId);

  if (!loan) throw new Error("این امانت پیدا نشد");
  if (loan.returnedAt !== null)
    throw new Error("این امانت قبلا بازگردانده شده است");

  writeData(
    KEY,
    loans.map((l) =>
      l.id === loanId ? { ...l, returnedAt: new Date().toISOString() } : l
    )
  );

  saveBooks(
    readBooks().map((b) =>
      b.id === loan.bookId
        ? {
            ...b,
            availableCopies: Math.min(b.totalCopies, b.availableCopies + 1),
          }
        : b
    )
  );

  notifyChange();
}
