import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import useLibraryData from "../hooks/useLibraryData";
import Footer from "./Footer";
import Header from "./Header";
import { returnBook } from "../api/loans";
import toast from "react-hot-toast";
import { formatDate, getLoanState, type LoanState } from "../utils/dates";

export default function MyLoans() {
  const { user } = useAuth();
  const { books, loans } = useLibraryData();
  const [returningId, setReturningId] = useState<string | null>(null);

  const bookOf = (id: string) => books.find((b) => b.id === id);
  const mine = loans.filter((l) => l.userId === user.id);

  const active = mine
    .filter((l) => l.returnedAt === null)
    .sort((a, b) => new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime());

  const history = mine
    .filter((l) => l.returnedAt !== null)
    .sort(
      (a, b) =>
        new Date(b.returnedAt as string).getTime() -
        new Date(a.returnedAt as string).getTime()
    );

  const handleReturn = async (loanId: string, title: string) => {
    setReturningId(loanId);
    try {
      await returnBook(loanId);
      toast.success(`${title} با موفقیت بازگردانده شد`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "خطای ناشناخته رخ داد.");
    } finally {
      setReturningId(null);
    }
  };

  const toneClass: Record<LoanState["tone"], string> = {
    ok: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400",
    warn: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400",
    late: "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400",
  };

  return (
    <>
      <Header />

      
      <div className="px-4 pb-6 sm:px-8 md:px-15">
        <h2 className="mt-8 text-xl font-bold text-side dark:text-daccent md:mt-10">
          کتاب‌های در دست شما
        </h2>

        {active.length === 0 ? (
          <p className="mt-4 text-[14px] text-side opacity-70 dark:text-white">
            فعلاً کتابی در امانت ندارید.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {active.map((loan) => {
              const book = bookOf(loan.bookId);
              const state = getLoanState(loan.dueAt);
              const title = book?.title ?? "کتاب حذف‌شده";

              return (
                <div
                  key={loan.id}
                  className="flex flex-row gap-3 rounded-xl border-2 border-secondary p-3 dark:border-daccent/70 sm:gap-4"
                >
                  {book && (
                    <img
                      src={book.coverUrl}
                      alt={book.title}
                      className="h-32 w-24 shrink-0 rounded-md object-cover"
                    />
                  )}

                 
                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                    <div>
                      <h4 className="font-bold dark:text-white">{title}</h4>
                      <p className="text-[12px] opacity-70 dark:text-white">
                        {book?.author}
                      </p>
                      <p className="mt-1 text-[12px] dark:text-white">
                        تاریخ امانت: {formatDate(loan.borrowedAt)}
                      </p>
                      <p className="text-[12px] dark:text-white">
                        موعد تحویل: {formatDate(loan.dueAt)}
                      </p>
                    </div>

                    <span
                      className={`w-fit rounded-full px-3 py-1 text-[11px] ${
                        toneClass[state.tone]
                      }`}
                    >
                      {state.text}
                    </span>

                    <button
                      type="button"
                      disabled={returningId !== null}
                      onClick={() => handleReturn(loan.id, title)}
                      className="cursor-pointer rounded-lg bg-side/80 px-4 py-1.5 text-[13px] text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-daccent/70"
                    >
                      {returningId === loan.id
                        ? "در حال ثبت..."
                        : "بازگرداندن کتاب"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ---------- تاریخچه ---------- */}
        <h3 className="mb-4 mt-12 font-bold text-side dark:text-daccent">
          تاریخچه‌ی امانت‌ها
        </h3>

        {history.length === 0 ? (
          <p className="text-[14px] text-side opacity-70 dark:text-white">
            هنوز کتابی بازگردانده نشده است.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {history.map((loan) => {
              const book = bookOf(loan.bookId);
              return (
                <div
                  key={loan.id}
                  className="flex w-full flex-col gap-1 rounded-xl border border-secondary px-4 py-3 text-[13px] dark:border-daccent/50 md:flex-row md:items-center md:justify-between"
                >
                  <span className="font-bold text-four dark:text-white">
                    {book?.title ?? "کتاب حذف‌شده"}
                  </span>
                  <span className="opacity-70 dark:text-white">
                    امانت: {formatDate(loan.borrowedAt)}
                  </span>
                  <span className="opacity-70 dark:text-white">
                    بازگشت: {formatDate(loan.returnedAt as string)}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}
