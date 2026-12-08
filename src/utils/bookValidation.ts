export type BookFormValues = {
  title: string;
  author: string;
  category: string;
  isbn: string;
  coverUrl: string;
  totalCopies: string;
};

export type BookFormErrors = Partial<Record<keyof BookFormValues, string>>;

export function toEnglishDigits(text: string): string {
  return text
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

export function validateBook(v: BookFormValues): BookFormErrors {
  const errors: BookFormErrors = {};

  if (!v.title.trim()) errors.title = "عنوان کتاب را وارد کنید.";
  if (!v.author.trim()) errors.author = "نام نویسنده را وارد کنید";
  if (!v.category) errors.category = "دسته‌بندی را انتخاب کنید";

  const isbn = toEnglishDigits(v.isbn).replace(/[\s-]/g, "");
  if (!v.isbn.trim()) {
    errors.isbn = "شابک را وارد کنید.";
  } else if (!/^(\d{9}[\dXx]|\d{13})$/.test(isbn)) {
    errors.isbn = "شابک باید ۱۰ یا ۱۳ رقم باشد (خط تیره مجاز است).";
  }

  const cover = v.coverUrl.trim();
  if (!cover) {
    errors.coverUrl = "تصویر جلد را وارد یا بارگذاری کنید.";
  } else if (!/^(https?:\/\/|\/|data:image\/)/.test(cover)) {
    errors.coverUrl = "آدرس تصویر معتبر نیست (باید با http یا https شروع شود).";
  }

  const copies = toEnglishDigits(v.totalCopies).trim();
  if (copies === "") {
    errors.totalCopies = "تعداد نسخه‌ها را وارد کنید.";
  } else if (!/^\d+$/.test(copies)) {
    errors.totalCopies = "تعداد نسخه‌ها باید عدد صحیح و غیرمنفی باشد.";
  }

  return errors;
}
