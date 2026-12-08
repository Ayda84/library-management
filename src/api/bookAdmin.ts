import type { Book } from "../types";
import { readBooks, saveBooks } from "./books";
import { LIBRARY_CHANGED, readLoans } from "./loans";
import { delay, maybeFail } from "./storage";

export type BookInput = {
  title: string;
  author: string;
  category: string;
  isbn: string;
  coverUrl: string;
  totalCopies: number;
};

// send notif for each change
const notify = () => window.dispatchEvent(new Event(LIBRARY_CHANGED));

const cleanIsbn = (isbn: string) => isbn.replace(/[\s-]/g, "");

// number loans for a book
function activeLoanCount(bookId: string): number {
  return readLoans().filter((l) => l.bookId === bookId && l.returnedAt === null)
    .length;
}

// add new book
export async function addBook(input: BookInput): Promise<Book> {
  await delay(600);
  const books = readBooks();
  maybeFail();

  if (books.some((b) => cleanIsbn(b.isbn) === cleanIsbn(input.isbn))) {
    throw new Error("کتابی با این شابک قبلاً ثبت شده است.");
  }

  const book: Book = {
    id: crypto.randomUUID(),
    ...input,
    rating: 0,
    availableCopies: input.totalCopies,
  };

  saveBooks([book, ...books]);
  notify();
  return book;
}

export async function updateBook(id: string, input: BookInput): Promise<Book> {
  await delay(600);
  const books = readBooks();
  maybeFail();

  const old = books.find((b) => b.id === id);
  if (!old) throw new Error("کتاب پیدا نشد.");

  if (
    books.some(
      (b) => b.id !== id && cleanIsbn(b.isbn) === cleanIsbn(input.isbn)
    )
  ) {
    throw new Error("کتاب دیگری با این شابک وجود دارد.");
  }

  const borrowed = activeLoanCount(id);
  if (input.totalCopies < borrowed) {
    throw new Error(
      `${borrowed} نسخه از این کتاب در امانت است؛ تعداد کل نسخه‌ها نمی‌تواند کمتر از آن باشد.`
    );
  }

  const updated: Book = {
    ...old,
    ...input,
    availableCopies: input.totalCopies - borrowed,
  };

  saveBooks(books.map((b) => (b.id === id ? updated : b)));
  notify();
  return updated;
}

export async function deleteBook(id: string): Promise<void> {
  await delay(600);
  maybeFail();

  if (activeLoanCount(id) > 0) {
    throw new Error("این کتاب در حال حاضر در امانت است و قابل حذف نیست.");
  }

  saveBooks(readBooks().filter((b) => b.id !== id));
  notify();
}
