import type { IconType } from "react-icons";
import { CiLinkedin } from "react-icons/ci";
import { FaInstagram, FaPhone } from "react-icons/fa";
import { IoMdTime } from "react-icons/io";
import { IoLocationOutline, IoMailOutline } from "react-icons/io5";
import { PiBookOpenTextLight } from "react-icons/pi";
import { RiTelegram2Line } from "react-icons/ri";

type SocialIcons = {
  id: number;
  icon: IconType;
};

type Contacts = {
  id: number;
  title: string;
  icon: IconType;
};

export default function Footer() {
  const icons: SocialIcons[] = [
    { id: 1, icon: FaInstagram },
    { id: 2, icon: RiTelegram2Line },
    { id: 3, icon: CiLinkedin },
    { id: 4, icon: IoMailOutline },
  ];

  const contact: Contacts[] = [
    {
      id: 1,
      title: "تهران، خیابان انقلاب، پلاک ۱۲۳",
      icon: IoLocationOutline,
    },
    {
      id: 2,
      title: "021-77445522",
      icon: FaPhone,
    },
    {
      id: 3,
      title: "info@ketabkhaneh.ir",
      icon: IoMailOutline,
    },
    {
      id: 4,
      title: "شنبه تا پنجشنبه، ۹ تا ۲۰",
      icon: IoMdTime,
    },
  ];

  return (
    <footer className="mt-16 md:mt-20 bg-secondary/70 dark:bg-dprimary/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 py-10 md:py-12 border-b border-accent">
          {/* About Section */}
          <div className="flex flex-col items-center md:items-start text-center md:text-right">
            <div className="flex items-center gap-2 mb-4">
              <div className="rounded-2xl bg-four dark:bg-dside p-2">
                <PiBookOpenTextLight className="w-5 h-5 text-primary dark:text-black" />
              </div>

              <h3 className="font-bold text-four dark:text-dside text-lg">
                کتابخانه
              </h3>
            </div>

            <p className="text-side dark:text-daccent text-xs sm:text-sm leading-7 max-w-md">
              سامانهٔ مدیریت کتابخانه و امانت کتاب؛ جستجو، امانت و پیگیری
              سررسیدها در یک‌جا.
            </p>

            {/* Social Icons */}
            <div className="flex items-center justify-center gap-3 mt-5">
              {icons.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-center w-10 h-10 rounded-full bg-four/50 hover:bg-four dark:bg-daccent/50 dark:hover:bg-daccent transition-all duration-300 cursor-pointer"
                  >
                    <Icon className="text-lg text-primary dark:text-black" />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Contact Section */}
          <div className="flex flex-col items-center md:items-start">
            <h2 className="text-four dark:text-dside font-bold text-base mb-4">
              تماس با ما
            </h2>

            <div className="flex flex-col gap-3 w-full max-w-sm">
              {contact.map((c) => {
                const Icon = c.icon;

                return (
                  <div
                    key={c.id}
                    className="flex items-center justify-center md:justify-start gap-2 text-side dark:text-daccent"
                  >
                    <Icon className="shrink-0 text-base" />

                    <p className="text-xs sm:text-sm leading-6 break-words">
                      {c.title}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-[11px] sm:text-xs py-4 text-side/90 dark:text-dside/50">
          © ۱۴۰۵ کتاب‌خانه — همهٔ حقوق محفوظ است.
        </div>
      </div>
    </footer>
  );
}
