import { seedBooks } from "../data/seedBooks";
import type { Book } from "../types";
import { delay, readData, writeData } from "./storage";

const KEY = "library_books";


export function readBooks(): Book[] {
  const saved = readData<Book[] | null>(KEY, null);
  if (saved) return saved;

  writeData(KEY, seedBooks);
  return seedBooks;
}


export function saveBooks(books: Book[]): void {
  writeData(KEY, books);
}


export async function getBooks(): Promise<Book[]> {
  await delay();
  return readBooks();
}