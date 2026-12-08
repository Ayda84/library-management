type Props = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
};

export default function Pagination({ page, totalPages, onChange }: Props) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const baseBtn =
    "min-w-9 cursor-pointer rounded-lg border-1 border-accent px-3 py-1 transition-colors duration-300 text-side dark:text-dside disabled:cursor-not-allowed disabled:opacity-40 ";

  return (
    <nav className="mt-10 flex flex-row flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        disabled={page === 1}
        className={baseBtn}
        onClick={() => onChange(page - 1)}
      >
        قبلی
      </button>

      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onChange(p)}
          className={`${baseBtn} ${
            p === page ? "bg-accent dark:bg-daccent" : "bg-transparent"
          }`}
        >
          {p}
        </button>
      ))}

      <button
        type="button"
        disabled={page === totalPages}
        className={baseBtn}
        onClick={() => onChange(page + 1)}
      >
        بعدی
      </button>
    </nav>
  );
}
