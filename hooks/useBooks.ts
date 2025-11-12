import { useEffect, useState } from "react";
import { Book } from "@/types";
import { getBooks, getBookDetail } from "@/api/bookApi";

export function useBooks(query: string, language: string = "ja") {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchBooks = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await getBooks(language, query);
        if (isMounted) setBooks(data);
      } catch (err: any) {
        console.error("useBooks error:", err.message);
        if (isMounted) setError("Failed to load books");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchBooks();

    return () => {
      isMounted = false;
    };
  }, [query, language]);

  return { books, loading, error };
}
