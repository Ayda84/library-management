import type { IconType } from "react-icons";
import { MdAccessTime } from "react-icons/md";
import { RiBookMarkedLine } from "react-icons/ri";
import { TbBooks } from "react-icons/tb";
import { useAuth } from "../context/AuthContext";
import useLibraryData from "../hooks/useLibraryData";
import { getDaysLeft } from "../utils/dates";

type Info = {
  id: number;
  title: string;
  value: string;
  icon: IconType;
  description: string;
};

export default function InformationBox() {
  const { user } = useAuth();
  const { loans } = useLibraryData();

  const mine = loans.filter((l) => l.userId === user.id);
  const active = mine.filter((l) => l.returnedAt === null);
  const returned = mine.filter((l) => l.returnedAt !== null);

  let dueValue = "—";
  let dueDescription = "بدون امانت فعال";

  if (active.length > 0) {
    const minDays = Math.min(...active.map((l) => getDaysLeft(l.dueAt)));

    if (minDays === 0) {
      dueValue = "امروز";
      dueDescription = "آخرین مهلت";
    } else {
      dueValue = Math.abs(minDays).toLocaleString("fa-IR");
      dueDescription = minDays < 0 ? "روز دیرکرد" : "روز دیگر";
    }
  }

  const information: Info[] = [
    {
      id: 1,
      title: "در امانت شما",
      value: active.length.toLocaleString("fa-IR"),
      icon: RiBookMarkedLine,
      description: "کتاب",
    },
    {
      id: 2,
      title: "نزدیک‌ترین سررسید",
      value: dueValue,
      icon: MdAccessTime,
      description: dueDescription,
    },
    {
      id: 3,
      title: "بازگردانده‌شده",
      value: returned.length.toLocaleString("fa-IR"),
      icon: TbBooks,
      description: "کتاب",
    },
  ];

  return (
    <>
      <div className="mt-10 flex flex-col items-center justify-center gap-3 px-4 md:mt-18 md:flex-row md:gap-8 md:px-0">
        {information.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="flex w-full flex-row items-center justify-start gap-3 rounded-xl border border-four px-3 py-2 dark:border-dside dark:bg-dsecondary/90 md:w-[25%] md:gap-5 md:px-5 md:py-5"
            >
              <div className="md:text-2xl bg-side/70 dark:bg-daccent/50 p-3 rounded-2xl">
                <Icon className="text-primary dark:text-dside" />
              </div>

              <div className="flex flex-col items-start justify-start gap-2 text-[12px] md:text-[16px]">
                <p className="text-side dark:text-dside">{item.title}</p>
                <div className="flex flex-row items-center justify-center gap-1 font-bold text-side dark:text-dside">
                  <h3>{item.value}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
