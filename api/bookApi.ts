import { Book } from "@/types";
import { apiClient } from "@/utils";

/**
 * Get all books by language and optional query keyword
 */
export async function getBooks(
  language: string,
  query: string
): Promise<Book[]> {
  try {
    const res = await apiClient.get(`/books`, { params: { language, query } });
    return res.data;
  } catch (error: any) {
    console.error("getBooks error:", error?.response?.data || error.message);
    return [];
  }
}

/**
 * Get book detail by slug
 */
export async function getBookDetail(slug: string): Promise<Book | null> {
  try {
    const res = await apiClient.get(`/book/${slug}`);
    return res.data;
  } catch (error: any) {
    console.error(
      "getBookDetail error:",
      error?.response?.data || error.message
    );
    return null;
  }
}

/**
 * Get user's favorite books
 */
export async function getFavorites(uuid: string): Promise<Book[]> {
  try {
    const res = await apiClient.get(`/favorites`, { params: { uuid } });
    return res.data;
  } catch (error: any) {
    console.error(
      "getFavorites error:",
      error?.response?.data || error.message
    );
    return [];
  }
}

/**
 * Add a favorite book
 */
export async function addFavorite(
  uuid: string,
  slug: string
): Promise<boolean> {
  try {
    await apiClient.post(`/favorites`, { uuid, slug });
    return true;
  } catch (error: any) {
    console.error("addFavorite error:", error?.response?.data || error.message);
    return false;
  }
}

/**
 * Download a book (return URL or file info)
 */
export async function downloadBook(slug: string): Promise<any> {
  try {
    const res = await apiClient.get(`/download/${slug}`);
    return res.data;
  } catch (error: any) {
    console.error(
      "downloadBook error:",
      error?.response?.data || error.message
    );
    return null;
  }
}
