import { NavLink } from "react-router";

const tabs = [
  { id: 1, label: "خانه", path: "/admin/AdminHome" },
  { id: 2, label: "امانت‌ها", path: "/admin/Trusts" },
];

export default function AdminTabs() {
  return (
    <>
      <div className="mt-8 flex flex-row gap-3 px-6 md:px-12 lg:px-30">
        {tabs.map((tab) => (
          <NavLink
            to={tab.path}
            key={tab.id}
            className={({ isActive }) =>
              `rounded-lg border border-accent px-4 py-1.5 text-[14px] transition-colors duration-300 dark:border-daccent/60
            ${
              isActive
                ? "bg-accent text-side dark:bg-daccent/60 dark:text-dside"
                : "text-side/70 dark:text-dside/70"
            }
          `
            }
          >
            {tab.label}
          </NavLink>
        ))}
      </div>
    </>
  );
}
