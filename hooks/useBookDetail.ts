import { getBookDetail } from "@/api/bookApi";
import { Book } from "@/types";
import { useEffect, useState } from "react";

export function useBookDetail(slug: string) {
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;

    let isMounted = true;

    const fetchDetail = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await getBookDetail(slug);
        if (isMounted) setBook(data);
      } catch (err: any) {
        console.error("useBookDetail error:", err.message);
        if (isMounted) setError("Failed to load book detail");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchDetail();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  return { book, loading, error };
}
