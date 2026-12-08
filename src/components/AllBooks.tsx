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
      <div className="flex md:flex-row flex-col items-center justify-between px-12 md:mt-17 mt-14">
        <h2 className="font-bold text-side md:text-[22px] dark:text-dside">
          مجموعه کتاب‌ها
        </h2>

        <div className="flex flex-row items-center justify-center md:gap-3 gap-2 mt-4 md:mt-0">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() =>
                update({ category: c.title === "همه" ? null : c.title })
              }
              className={`text-[13px] md:text-[16px] cursor-pointer border-1 border-accent px-2 py-1 rounded-xl transition-colors duration-300 dark:text-dside ${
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

      <div className="flex flex-row items-center justify-end gap-4 px-12 mt-5 text-[14px]">
        <button
          type="button"
          aria-pressed={onlyAvailable}
          onClick={() => update({ available: onlyAvailable ? null : "1" })}
          className={`cursor-pointer border-1 border-accent px-3 py-1 rounded-xl transition-colors duration-300 text-side dark:text-dside ${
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
          className="cursor-pointer border-1 border-accent px-2 py-1 rounded-xl bg-transparent text-side dark:text-dside dark:bg-dsecondary outline-none"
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
