import { NavLink, useNavigate } from "react-router";
import { PiBookOpenTextLight } from "react-icons/pi";
import ThemeToggle from "./ThemeToggle";
import TodayDate from "./Ui/TodayDate";
import { useAuth } from "../context/AuthContext";
import type { Role } from "../types";

type RoleOption = {
  key: Role;
  label: string;
  path: string;
};

const roles: RoleOption[] = [
  { key: "user", label: "کاربر", path: "/" },
  { key: "admin", label: "مدیر", path: "/admin/AdminHome" },
];

type NavItem = {
  id: number;
  label: string;
  path: string;
  role?: Role; 
};

const navItems: NavItem[] = [
  { id: 1, label: "کتاب‌ها", path: "/" },
  { id: 2, label: "امانت‌های من", path: "/my-loans", role: "user" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `transition-colors duration-300 hover:text-side dark:hover:text-daccent ${
    isActive ? "font-bold text-side dark:text-daccent" : "text-four dark:text-dside"
  }`;

export default function Header() {
  const { role: currentRole, setRole } = useAuth();
  const navigate = useNavigate();

  const handleChange = (option: RoleOption) => {
    setRole(option.key);
    navigate(option.path);
  };

  return (

    <div className="sticky top-0 z-50 flex w-full flex-col gap-3 bg-secondary/70 px-4 py-4 backdrop-blur-md dark:bg-dprimary/70 md:flex-row md:items-center md:justify-between md:px-13 md:py-5">
      <div className="flex flex-row flex-wrap items-center gap-4 md:gap-8">
        <div className="flex flex-row items-center justify-center gap-1.5">
          <div className="rounded-3xl bg-four dark:bg-dside p-1">
            <PiBookOpenTextLight className="w-5 h-5 text-primary dark:text-black" />
          </div>
          <h3 className="font-bold text-four dark:text-dside text-[18px]">
            کتابخانه
          </h3>
        </div>

        <div className="flex flex-row items-center gap-5 text-[14px] md:text-[16px]">
          {navItems
            .filter((item) => !item.role || item.role === currentRole)
            .map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                end={item.path === "/"}
                className={linkClass}
              >
                {item.label}
              </NavLink>
            ))}
        </div>
      </div>

      <div className="flex flex-row items-center justify-between gap-4 md:justify-center md:gap-5">
        <div className="flex flex-row items-center gap-1 rounded-xl border p-1 text-[14px] font-bold">
          {roles.map((option) => (
            <button
              key={option.key}
              type="button"
              onClick={() => handleChange(option)}
              className={`rounded-lg px-3 py-1.5 transition-colors duration-300 cursor-pointer ${
                currentRole === option.key
                  ? "bg-accent text-four dark:bg-dsecondary dark:text-dside"
                  : "text-four/70 dark:text-dside/70"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="text-four dark:text-dside">
          <ThemeToggle />
        </div>

        <div className="hidden text-four dark:text-dside lg:block">
          <TodayDate />
        </div>
      </div>
    </div>
  );
}