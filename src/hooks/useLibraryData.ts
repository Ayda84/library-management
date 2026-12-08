import { useEffect, useState } from "react";
import { readBooks } from "../api/books";
import { LIBRARY_CHANGED, readLoans } from "../api/loans";

export default function useLibraryData() {
  const [data, setData] = useState(() => ({
    books: readBooks(),
    loans: readLoans(),
  }));

  useEffect(() => {
    // foreach change read again
    const refresh = () => setData({ books: readBooks(), loans: readLoans() });

    window.addEventListener(LIBRARY_CHANGED, refresh);

    return () => window.removeEventListener(LIBRARY_CHANGED, refresh);
  }, []);

  return data;
}
