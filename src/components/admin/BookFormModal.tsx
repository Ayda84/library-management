import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import toast from "react-hot-toast";
import type { Book } from "../../types";
import { addBook, updateBook } from "../../api/bookAdmin";
import type { BookInput } from "../../api/bookAdmin";
import { CATEGORIES } from "../../data/categories";
import { toEnglishDigits, validateBook } from "../../utils/bookValidation";
import type { BookFormValues } from "../../utils/bookValidation";

type Props = {
  book: Book | null;
  onClose: () => void;
};

const inputClass = (hasError: boolean) =>
  `w-full rounded-lg border bg-transparent px-3 py-2 text-[14px] outline-none text-side dark:text-dside ${
    hasError
      ? "border-red-500"
      : "border-accent focus:border-four dark:border-daccent/60 dark:focus:border-daccent"
  }`;

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1 text-[13px] text-side dark:text-dside">
      <span>{label}</span>
      {children}
      {error && <span className="text-[12px] text-red-500">{error}</span>}
    </div>
  );
}

export default function BookFormModal({ book, onClose }: Props) {
  const [values, setValues] = useState<BookFormValues>({
    title: book?.title ?? "",
    author: book?.author ?? "",
    category: book?.category ?? "",
    isbn: book?.isbn ?? "",
    coverUrl: book?.coverUrl ?? "",
    totalCopies: book ? String(book.totalCopies) : "",
  });

  const [touched, setTouched] = useState<
    Partial<Record<keyof BookFormValues, boolean>>
  >({});
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  const errors = validateBook(values);
  const showError = (field: keyof BookFormValues) =>
    touched[field] || submitted ? errors[field] : undefined;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const setValue = (field: keyof BookFormValues, value: string) =>
    setValues((prev) => ({ ...prev, [field]: value }));

  const blur = (field: keyof BookFormValues) =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("فقط فایل تصویر مجاز است.");
      return;
    }
    if (file.size > 300 * 1024) {
      toast.error("حجم تصویر باید کمتر از ۳۰۰ کیلوبایت باشد.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setValue("coverUrl", String(reader.result));
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;

    const input: BookInput = {
      title: values.title.trim(),
      author: values.author.trim(),
      category: values.category,
      isbn: toEnglishDigits(values.isbn).trim(),
      coverUrl: values.coverUrl.trim(),
      totalCopies: Number(toEnglishDigits(values.totalCopies)),
    };

    setSaving(true);
    try {
      if (book) {
        await updateBook(book.id, input);
        toast.success("اطلاعات کتاب ویرایش شد.");
      } else {
        await addBook(input);
        toast.success("کتاب جدید ثبت شد.");
      }
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "خطای ناشناخته رخ داد.");
    } finally {
      setSaving(false);
    }
  };

  const isDataUrl = values.coverUrl.startsWith("data:");

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        noValidate
        className="flex max-h-[90vh] w-full max-w-lg flex-col gap-4 overflow-y-auto rounded-2xl bg-primary p-6 dark:bg-dprimary"
      >
        <h3 className="text-lg font-bold text-side dark:text-dside">
          {book ? "ویرایش کتاب" : "افزودن کتاب جدید"}
        </h3>

        <Field label="عنوان کتاب" error={showError("title")}>
          <input
            value={values.title}
            onChange={(e) => setValue("title", e.target.value)}
            onBlur={() => blur("title")}
            className={inputClass(!!showError("title"))}
          />
        </Field>

        <Field label="نویسنده" error={showError("author")}>
          <input
            value={values.author}
            onChange={(e) => setValue("author", e.target.value)}
            onBlur={() => blur("author")}
            className={inputClass(!!showError("author"))}
          />
        </Field>

        <Field label="دسته‌بندی" error={showError("category")}>
          <select
            value={values.category}
            onChange={(e) => setValue("category", e.target.value)}
            onBlur={() => blur("category")}
            className={`${inputClass(
              !!showError("category")
            )} dark:bg-dprimary`}
          >
            <option value="">انتخاب کنید...</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>

        <Field label="شابک (ISBN)" error={showError("isbn")}>
          <input
            dir="ltr"
            value={values.isbn}
            onChange={(e) => setValue("isbn", e.target.value)}
            onBlur={() => blur("isbn")}
            placeholder="978-964-445-571-4"
            className={inputClass(!!showError("isbn"))}
          />
        </Field>

        <Field label="تعداد کل نسخه‌ها" error={showError("totalCopies")}>
          <input
            inputMode="numeric"
            value={values.totalCopies}
            onChange={(e) => setValue("totalCopies", e.target.value)}
            onBlur={() => blur("totalCopies")}
            className={inputClass(!!showError("totalCopies"))}
          />
        </Field>

        <Field label="تصویر جلد" error={showError("coverUrl")}>
          {isDataUrl ? (
            <div className="flex items-center justify-between rounded-lg border border-accent px-3 py-2 text-[13px] dark:border-daccent/60">
              <span>تصویر انتخاب‌شده از فایل</span>
              <button
                type="button"
                onClick={() => setValue("coverUrl", "")}
                className="cursor-pointer text-red-500"
              >
                حذف
              </button>
            </div>
          ) : (
            <input
              dir="ltr"
              value={values.coverUrl}
              onChange={(e) => setValue("coverUrl", e.target.value)}
              onBlur={() => blur("coverUrl")}
              placeholder="https://..."
              className={inputClass(!!showError("coverUrl"))}
            />
          )}

          <input
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="mt-1 text-[12px]"
          />

        
          {values.coverUrl && !errors.coverUrl && (
            <img
              src={values.coverUrl}
              alt="پیش‌نمایش جلد"
              className="mt-2 h-32 w-24 rounded-md object-cover"
            />
          )}
        </Field>

          <div className="flex flex-row justify-center items-center">

          </div>

        <div className="mt-2 flex flex-row justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-accent px-5 py-1.5 text-[14px] text-side dark:border-daccent/60 dark:text-dside"
          >
            انصراف
          </button>
          <button
            type="submit"
            disabled={saving}
            className="cursor-pointer rounded-lg bg-side/80 px-5 py-1.5 text-[14px] text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-daccent/70"
          >
            {saving ? "در حال ثبت..." : book ? "ذخیره تغییرات" : "ثبت کتاب"}
          </button>
        </div>
      </form>
    </div>
  );
}
