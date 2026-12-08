import { IoIosSearch } from "react-icons/io";
import useBookParams from "../hooks/useBookParams";
import { useEffect, useState } from "react";
import useDebounce from "../hooks/useDebounce";

export default function SearchBox() {
  const { q, update } = useBookParams();

  const [text, setText] = useState(q);

  const debouncedText = useDebounce(text, 400);

  useEffect(() => {
    const clean = debouncedText.trim();
    if (clean !== q) update({ q: clean }, true);
  }, [debouncedText]);

  useEffect(() => {
    if (q === "") setText("");
  }, [q]);

  return (
    <>
      <div className="flex w-full items-center justify-center md:mt-9">
        <div className="relative w-full overflow-hidden">
          <div className="relative z-10 flex flex-col gap-4 px-5 pt-10 sm:px-10 md:gap-8 md:px-20 md:pt-12">
            <p className="text-[10px] text-four dark:text-daccent md:text-[12px]">
              فضای آرام برای کشف کتاب‌ها
            </p>
            <h2 className="text-2xl font-bold text-side dark:text-dside md:text-3xl">
              کتاب بعدی‌ات را پیدا کن
            </h2>

            <div className="flex h-[50px] w-full flex-row items-center justify-start gap-2 rounded-[8px] border-2 border-four/70 bg-white/70 px-2 dark:border-daccent dark:bg-dsecondary/60 md:mt-5 md:w-[60%]">
              <IoIosSearch className="h-7 w-7 shrink-0 cursor-pointer text-secondary dark:text-dfour" />
              <input
                type="search"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="نام کتاب یا نویسنده..."
                className="h-full w-full bg-transparent text-[16px] text-side outline-none dark:text-dside md:text-[14px]"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
