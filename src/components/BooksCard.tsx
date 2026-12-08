import { useEffect, useMemo, useState } from "react";
import type { Book, Loan } from "../types";
import useBookParams from "../hooks/useBookParams";
import { getBooks, readBooks } from "../api/books";
import BookCardSkeleton from "./BookCardSkeleton";
import { FaArrowRotateLeft, FaStar } from "react-icons/fa6";
import Pagination from "./Pagination";
import { useAuth } from "../context/AuthContext";
import {
  borrowBook,
  getLoans,
  LOAN_DAYS,
  MAX_ACTIVE_LOANS,
  readLoans,
} from "../api/loans";
import toast from "react-hot-toast";

const PAGE_SIZE = 8;

type LoadStatus = "loading" | "error" | "success";

function getButtonStyle(enabled: boolean): string {
  if (!enabled)
    return "bg-secondary text-side/70 cursor-not-allowed dark:bg-dfour/70";
  return "bg-side/80 transition-colors duration-300 text-white hover:opacity-90 cursor-pointer dark:bg-daccent/70";
}

function normalize(text: string): string {
  return text.trim().toLowerCase().replace(/ي/g, "ی").replace(/ك/g, "ک");
}

export default function BooksCard() {
  const [books, setBooks] = useState<Book[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");
  const [reloadKey, setReloadKey] = useState(0);
  const [loans, setLoans] = useState<Loan[]>([]);
  const [borrowingId, setBorrowingId] = useState<string | null>(null);

  const { user, role } = useAuth();

  const { q, category, onlyAvailable, sort, page, update, clearFilters } =
    useBookParams();

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");

    Promise.all([getBooks(), getLoans()])
      .then(([booksData, loansData]) => {
        if (cancelled) return;
        setBooks(booksData);
        setLoans(loansData);
        setStatus("success");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  // active books
  const myActiveLoans = useMemo(
    () => loans.filter((l) => l.userId === user.id && l.returnedAt === null),
    [loans, user.id]
  );

  const borrowedIds = useMemo(
    () => new Set(myActiveLoans.map((l) => l.bookId)),
    [myActiveLoans]
  );
  const limitReached = myActiveLoans.length >= MAX_ACTIVE_LOANS;

  const handleBorrow = async (book: Book) => {
    if (role !== "user") {
      toast.error("برای امانت گرفتن، نقش «کاربر» را انتخاب کنید.");
      return;
    }

    setBorrowingId(book.id);
    try {
      await borrowBook(book.id, user.id);

      setBooks(readBooks());
      setLoans(readLoans());

      toast.success(`${book.title} امانت گرفته شد به مدت ${LOAN_DAYS} روز`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "خطای ناشناخته رخ داد.");
    } finally {
      setBorrowingId(null);
    }
  };

  // filter
  const filtered = useMemo(() => {
    const term = normalize(q);

    let result = books.filter((b) => {
      const matchText =
        !term ||
        normalize(b.title).includes(term) ||
        normalize(b.author).includes(term);
      const matchCategory = category === "همه" || b.category === category;
      const matchAvailable = !onlyAvailable || b.availableCopies > 0;
      return matchText && matchCategory && matchAvailable;
    });

    if (sort === "title") {
      result = [...result].sort((a, b) => a.title.localeCompare(b.title, "fa"));
    } else if (sort === "rating") {
      result = [...result].sort((a, b) => b.rating - a.rating);
    }
    return result;
  }, [books, q, category, onlyAvailable, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const handlePageChange = (p: number) => {
    update({ page: p === 1 ? null : String(p) });
    // window.scrollTo({ top: 0, behavior: "smooth" });
  };
  // loading
  if (status === "loading") {
    return (
      <div className="mx-auto grid grid-cols-1 justify-items-center px-5 gap-y-15 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-10 mb-3">
        {Array.from({ length: PAGE_SIZE }, (_, i) => (
          <BookCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  // error
  if (status === "error") {
    return (
      <div className="mt-16 flex flex-col items-center gap-4 px-6 text-center text-side dark:text-dside">
        <p>مشکلی در بارگذاری کتاب‌ها پیش آمد.</p>

        <button
          className="flex flex-row items-center justify-center gap-1 cursor-pointer rounded-lg bg-side/80 px-6 py-2 text-white hover:opacity-90 dark:bg-daccent/70"
          type="button"
          onClick={() => setReloadKey((key) => key + 1)}
        >
          <p>تلاش دوباره</p>
          <FaArrowRotateLeft />
        </button>
      </div>
    );
  }

  // not found
  if (filtered.length === 0) {
    return (
      <div className="mt-16 flex flex-col items-center gap-4 px-6 text-center text-side dark:text-dside">
        <p className="text-lg font-bold">کتابی پیدا نشد!</p>
        <p className="text-[14px] opacity-70">
          با جستجو یا فیلترهای فعلی هیچ کتابی مطابقت ندارد.
        </p>

        <button
          className="cursor-pointer rounded-lg bg-side/80 px-6 py-2 text-white hover:opacity-90 dark:bg-daccent/70"
          type="button"
          onClick={clearFilters}
        >
          پاک کردن فیلترها
        </button>
      </div>
    );
  }

  return (
    <>
      <p className="md:px-12 mt-6 text-[13px] text-side/70 dark:text-dside/70 px-8">
        {filtered.length.toLocaleString("fa-IR")} کتاب پیدا شد
      </p>

      <div className="mx-auto grid grid-cols-1 justify-items-center px-5 gap-y-15 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-6 mb-3">
        {pageItems.map((card) => {
          const isBorrowed = borrowedIds.has(card.id);
          const isOutOfStock = card.availableCopies <= 0;
          const isBorrowing = borrowingId === card.id;

          let label = "امانت گرفتن";
          let hint = "";
          let canBorrow = true;

          if (isBorrowed) {
            label = "در امانت شما";
            hint = "یک نسخه از این کتاب هم‌اکنون نزد شماست.";
            canBorrow = false;
          } else if (isOutOfStock) {
            label = "ناموجود";
            canBorrow = false;
          } else if (limitReached) {
            hint = `امکان امانت بیش از ${MAX_ACTIVE_LOANS.toLocaleString(
              "fa-IR"
            )} کتاب وجود ندارد.`;
            canBorrow = false;
          }

          if (isBorrowing) label = "در حال ثبت...";

          return (
            <div
              key={card.id}
              className="group flex w-[256px] cursor-pointer flex-col items-center border-2 border-secondary rounded-[10px] px-3 py-3 dark:border-daccent/70"
            >
              <div className="relative h-[300px] w-full overflow-hidden rounded-[3px] shadow-lg shadow-black/30 transition-transform duration-500 group-hover:-translate-y-2">
                <img
                  src={card.coverUrl}
                  alt={card.title}
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                <span className="absolute top-3 left-3 rounded-full bg-white/20 px-3 py-1 text-[10px] text-white backdrop-blur-sm">
                  {card.category}
                </span>

                {card.rating > 0 && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 text-[11px] text-white">
                    <FaStar className="text-amber-400" />
                    <span>{card.rating.toLocaleString("fa-IR")}</span>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 p-4 text-center">
                  <h4 className="font-bold text-white drop-shadow">
                    {card.title}
                  </h4>
                  <span className="text-[11px] text-white/80">
                    {card.author}
                  </span>
                </div>
              </div>

              <div className="mt-3 flex w-full flex-col items-center gap-3">
                <div className="flex w-full flex-row items-center justify-between text-sm">
                  <span className="text-[10px] text-four dark:text-dfour/70">
                    {card.availableCopies.toLocaleString("fa-IR")} از{" "}
                    {card.totalCopies.toLocaleString("fa-IR")} نسخه
                  </span>

                  <p
                    dir="ltr"
                    className="text-[10px] text-gray-500 dark:text-gray-400"
                  >
                    {card.isbn}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={!canBorrow || borrowingId !== null}
                  onClick={() => handleBorrow(card)}
                  className={`px-12 py-1 mt-2 rounded-lg ${getButtonStyle(
                    canBorrow
                  )}`}
                >
                  {label}
                </button>

                {hint && (
                  <p className="text-center text-[11px] leading-5 text-amber-700 dark:text-amber-400">
                    {hint}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <Pagination
        page={currentPage}
        totalPages={totalPages}
        onChange={handlePageChange}
      />
    </>
  );
}
