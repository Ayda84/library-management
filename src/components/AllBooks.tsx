import useBookParams, { type SortKey } from "../hooks/useBookParams";
import BooksCard from "./BooksCard";

type Category = {
  id: number;
  title: string;
};

const categories: Category[] = [
  { id: 1, title: "همه" },
  { id: 2, title: "ادبیات" },
  { id: 3, title: "تاریخ" },
  { id: 4, title: "علمی" },
  { id: 5, title: "فلسفه" },
  { id: 6, title: "روانشناسی" },
  { id: 7, title: "کودک" },
];

export default function AllBooks() {
  const { category, onlyAvailable, sort, update } = useBookParams();

  return (
    <>
      <div className="mt-14 flex flex-col items-center justify-between gap-4 px-4 sm:px-8 md:mt-17 md:flex-row md:px-12">
        <h2 className="font-bold text-side dark:text-dside md:text-[22px]">
          مجموعه کتاب‌ها
        </h2>

        <div className="flex flex-row flex-wrap items-center justify-center gap-2 md:gap-3">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() =>
                update({ category: c.title === "همه" ? null : c.title })
              }
              className={`cursor-pointer rounded-xl border-1 border-accent px-2 py-1 text-[13px] transition-colors duration-300 dark:text-dside md:text-[16px] ${
                category === c.title
                  ? "bg-four text-primary dark:bg-daccent/70"
                  : "bg-secondary/50 text-side dark:bg-daccent/30"
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-row flex-wrap items-center justify-center gap-3 px-4 text-[14px] sm:px-8 md:justify-end md:gap-4 md:px-12">
        <button
          type="button"
          aria-pressed={onlyAvailable}
          onClick={() => update({ available: onlyAvailable ? null : "1" })}
          className={`cursor-pointer rounded-xl border-1 border-accent px-3 py-1 text-side transition-colors duration-300 dark:text-dside text-[12px] ${
            onlyAvailable
              ? "bg-four text-white dark:bg-daccent"
              : "bg-transparent"
          }`}
        >
          فقط کتاب‌های موجود
        </button>

        <select
          value={sort}
          onChange={(e) => {
            const value = e.target.value as SortKey;
            update({ sort: value === "default" ? null : value });
          }}
          className="cursor-pointer rounded-xl border-1 border-accent bg-transparent px-2 py-1 text-[12px] text-side outline-none dark:bg-dsecondary dark:text-dside"
        >
          <option value="default">مرتب‌سازی: پیش‌فرض</option>
          <option value="title">بر اساس نام</option>
          <option value="rating">بر اساس امتیاز</option>
        </select>
      </div>

      <BooksCard />
    </>
  );
}
