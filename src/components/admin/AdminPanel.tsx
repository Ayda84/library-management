import { useState } from "react";
import toast from "react-hot-toast";
import { AiOutlinePlus } from "react-icons/ai";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import type { Book } from "../../types";
import useLibraryData from "../../hooks/useLibraryData";
import { deleteBook } from "../../api/bookAdmin";
import BookFormModal from "./BookFormModal";

export default function AdminPanel() {
  const { books, loans } = useLibraryData(); 

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Book | null>(null); 
  const [deletingId, setDeletingId] = useState<string | null>(null);

 
  const borrowedCount = (bookId: string) =>
    loans.filter((l) => l.bookId === bookId && l.returnedAt === null).length;

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (book: Book) => {
    setEditing(book);
    setFormOpen(true);
  };

  const handleDelete = async (book: Book) => {
    if (!window.confirm(`کتاب «${book.title}» حذف شود؟`)) return;

    setDeletingId(book.id);
    try {
      await deleteBook(book.id);
      toast.success(`«${book.title}» حذف شد.`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "خطای ناشناخته رخ داد.");
    } finally {
      setDeletingId(null);
    }
  };


  const renderActions = (book: Book) => {
    const inLoan = borrowedCount(book.id) > 0;
    return (
      <div className="flex flex-row items-center gap-2">
        <button
          type="button"
          onClick={() => openEdit(book)}
          title="ویرایش"
          className="cursor-pointer rounded-md border border-accent p-2 text-side hover:bg-secondary dark:border-daccent/60 dark:text-dside dark:hover:bg-dsecondary"
        >
          <FiEdit2 />
        </button>
        <button
          type="button"
          onClick={() => handleDelete(book)}
          disabled={inLoan || deletingId !== null}
          title={inLoan ? "این کتاب در امانت است و قابل حذف نیست" : "حذف"}
          className="cursor-pointer rounded-md border border-red-400 p-2 text-red-500 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40 dark:hover:bg-red-500/10"
        >
          {deletingId === book.id ? "..." : <FiTrash2 />}
        </button>
      </div>
    );
  };

  return (
    <>
      <div className="mt-10 flex flex-col gap-4 px-6 md:flex-row md:items-center md:justify-between md:px-12 lg:px-30">
        <div className="flex flex-col items-start justify-start gap-4">
          <h2 className="text-side font-bold text-2xl dark:text-daccent">
            مدیریت مجموعه کتابخانه
          </h2>
          <p className="text-[14px] text-side/70 dark:text-daccent/70">
            کتاب‌ها را ثبت، ویرایش و حذف کنید. کتابی که نسخه‌ای از آن در امانت
            است قابل حذف نیست.
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="flex w-fit flex-row items-center justify-center gap-1 border-1 border-side dark:border-daccent px-2 py-1 rounded-[5px] text-side dark:text-dfour bg-accent/70 dark:bg-daccent/40 hover:bg-transparent transition-colors duration-300 cursor-pointer"
        >
          <AiOutlinePlus />
          <p className="text-[14px]">افزودن کتاب جدید</p>
        </button>
      </div>

      <div className="mt-8 px-6 pb-12 text-side dark:text-dside md:px-12 lg:px-30">
        {books.length === 0 ? (
          <p className="text-center text-[14px] opacity-70">
            هنوز کتابی ثبت نشده است.
          </p>
        ) : (
          <>
            
            {/* just desktop  */}
            <div className="hidden md:block">
              <table className="w-full text-right text-[14px]">
                <thead>
                  <tr className="border-b border-accent text-[13px] opacity-70 dark:border-daccent/50">
                    <th className="p-3 font-normal">جلد</th>
                    <th className="p-3 font-normal">عنوان و نویسنده</th>
                    <th className="p-3 font-normal">دسته</th>
                    <th className="p-3 font-normal">شابک</th>
                    <th className="p-3 font-normal">نسخه‌ها</th>
                    <th className="p-3 font-normal">عملیات</th>
                  </tr>
                </thead>
                <tbody>
                  {books.map((book) => (
                    <tr
                      key={book.id}
                      className="border-b border-secondary dark:border-daccent/30"
                    >
                      <td className="p-3">
                        <img
                          src={book.coverUrl}
                          alt={book.title}
                          className="h-14 w-10 rounded object-cover"
                        />
                      </td>
                      <td className="p-3">
                        <p className="font-bold">{book.title}</p>
                        <p className="text-[12px] opacity-70">{book.author}</p>
                      </td>
                      <td className="p-3">{book.category}</td>
                      <td className="p-3" dir="ltr">
                        {book.isbn}
                      </td>
                      <td className="p-3">
                        {book.availableCopies.toLocaleString("fa-IR")} از{" "}
                        {book.totalCopies.toLocaleString("fa-IR")}
                        {borrowedCount(book.id) > 0 && (
                          <span className="block text-[11px] text-amber-600 dark:text-amber-400">
                            {borrowedCount(book.id).toLocaleString("fa-IR")} در امانت
                          </span>
                        )}
                      </td>
                      <td className="p-3">{renderActions(book)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* just mobile  */}
            <div className="flex flex-col gap-3 md:hidden">
              {books.map((book) => (
                <div
                  key={book.id}
                  className="flex flex-row gap-3 rounded-xl border-2 border-secondary p-3 dark:border-daccent/70"
                >
                  <img
                    src={book.coverUrl}
                    alt={book.title}
                    className="h-24 w-16 shrink-0 rounded object-cover"
                  />
                  <div className="flex flex-1 flex-col gap-1 text-[13px]">
                    <p className="font-bold">{book.title}</p>
                    <p className="opacity-70">{book.author}</p>
                    <p>{book.category}</p>
                    <p dir="ltr" className="text-right text-[12px] opacity-70">
                      {book.isbn}
                    </p>
                    <p>
                      {book.availableCopies.toLocaleString("fa-IR")} از{" "}
                      {book.totalCopies.toLocaleString("fa-IR")} نسخه
                      {borrowedCount(book.id) > 0 && " (در امانت)"}
                    </p>
                    <div className="mt-1">{renderActions(book)}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

    
      {formOpen && (
        <BookFormModal
          key={editing?.id ?? "new"}
          book={editing}
          onClose={() => setFormOpen(false)}
        />
      )}
    </>
  );
}