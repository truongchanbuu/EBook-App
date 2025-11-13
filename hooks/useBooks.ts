import { useEffect, useState } from "react";
import { Book } from "@/types";
import { getBooks } from "@/api/bookApi";

export function useBooks(query?: string | null, language?: string | null) {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchBooks = async () => {
      setLoading(true);
      setError(null);

      try {
        // Normalize empty strings to null
        const normalizedLanguage = language && language.trim() ? language.trim() : null;
        const normalizedQuery = query && query.trim() ? query.trim() : null;
        
        const data = await getBooks(normalizedLanguage, normalizedQuery);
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
