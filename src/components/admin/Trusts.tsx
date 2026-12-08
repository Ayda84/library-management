import useLibraryData from "../../hooks/useLibraryData";
import { formatDate, getLoanState } from "../../utils/dates";
import Header from "../Header";
import AdminTabs from "./AdminTabs";

const userNames: Record<string, string> = { u1: "سارا راد" };

const toneClass = {
  ok: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400",
  warn: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400",
  late: "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400",
};

export default function Trusts() {
  const { books, loans } = useLibraryData();

  const sorted = [...loans].sort(
    (a, b) =>
      new Date(b.borrowedAt).getTime() - new Date(a.borrowedAt).getTime()
  );

  return (
    <>
      <Header />
      <AdminTabs />

      <div className="px-6 py-8 text-side dark:text-dside md:px-12 lg:px-30">
        <h2 className="mb-6 text-2xl font-bold dark:text-daccent">امانت‌ها</h2>

        {sorted.length === 0 ? (
          <p className="text-[14px] opacity-70">هنوز امانتی ثبت نشده است.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {sorted.map((loan) => {
              const book = books.find((b) => b.id === loan.bookId);
              const state =
                loan.returnedAt === null ? getLoanState(loan.dueAt) : null;

              return (
                <div
                  key={loan.id}
                  className="flex flex-col gap-2 rounded-xl border border-secondary px-4 py-3 text-[13px] md:flex-row md:items-center md:justify-between dark:border-daccent/50"
                >
                  <span>{book?.title ?? "کتاب حذف‌شده"}</span>
                  <span>{userNames[loan.userId] ?? loan.userId}</span>
                  <span className="opacity-70">
                    امانت: {formatDate(loan.borrowedAt)}
                  </span>
                  <span className="opacity-70">
                    موعد: {formatDate(loan.dueAt)}
                  </span>

                  {state ? (
                    <span
                      className={`w-fit rounded-full px-3 py-1 text-[11px] ${
                        toneClass[state.tone]
                      }`}
                    >
                      {state.text}
                    </span>
                  ) : (
                    <span className="w-fit rounded-full bg-secondary px-3 py-1 text-[11px] dark:bg-dsecondary">
                      بازگردانده شد ({formatDate(loan.returnedAt as string)})
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
