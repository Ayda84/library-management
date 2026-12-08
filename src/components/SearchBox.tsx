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
      <div className="flex items-center justify-center w-full md:mt-9">
        <div className="relative overflow-hidden w-full">
          <div className="relative z-10 pt-12 px-20 flex flex-col md:gap-8 gap-4">
            <p className="text-four dark:text-daccent md:text-[12px] text-[10px]">
              فضای آرام برای کشف کتاب‌ها
            </p>
            <h2 className="font-bold text-side md:text-3xl dark:text-dside">
              کتاب بعدی‌ات را پیدا کن
            </h2>
            <div className="flex flex-row items-center justify-start border-2 border-four/70 dark:border-daccent md:w-[60%] h-[50px] rounded-[8px] bg-white/70 dark:bg-dfive/60 gap-2 px-2 md:mt-5">
              <IoIosSearch className="w-7 h-7 text-secondary dark:text-dprimary cursor-pointer" />
              <input
                type="search"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="نام کتاب یا نویسنده..."
                className="w-full h-full outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
