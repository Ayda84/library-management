import { useSearchParams } from "react-router";

export type SortKey = "default" | "title" | "rating";

export default function useBookParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const q = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "همه";
  const onlyAvailable = searchParams.get("available") === "1";
  const sortRaw = searchParams.get("sort");
  const sort: SortKey =
    sortRaw === "title" || sortRaw === "rating" ? sortRaw : "default";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  const update = (changes: Record<string, string | null>, replace = false) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        for (const [key, value] of Object.entries(changes)) {
          if (value === null || value === "") next.delete(key);
          else next.set(key, value);
        }

        if (!("page" in changes)) next.delete("page");
        return next;
      },
      { replace }
    );
  };

  const clearFilters = () => setSearchParams({});

  return { q, category, onlyAvailable, sort, page, update, clearFilters };
}
