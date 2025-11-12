import React, { useState, useMemo } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  useWindowDimensions,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useBooks } from "@/hooks/useBooks";
import { useTheme } from "@/hooks/useTheme";
import { BookCard } from "@/components/BookCard";
import { BookCardSkeleton } from "@/components/BookCardSkeleton";
import { SearchBar } from "@/components/SearchBar";
import { SectionHeader } from "@/components/SectionHeader";
import { EmptyState } from "@/components/EmptyState";
import { Spacing } from "@/constants/spacing";
import { Book } from "@/types";

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const isTablet = width > 800;

  // Fetch books - default to "ja" for Japanese books
  // Modify to support multiple languages if needed
  const { books, loading, error } = useBooks(searchQuery, "ja");

  const booksByLanguage = useMemo(() => {
    const grouped: Record<string, Book[]> = {};
    books.forEach((book) => {
      if (!grouped[book.language]) {
        grouped[book.language] = [];
      }
      grouped[book.language].push(book);
    });
    return grouped;
  }, [books]);

  const languageKeys = Object.keys(booksByLanguage).sort();

  const getLanguageLabel = (lang: string) => {
    const labels: Record<string, string> = {
      ja: "日本語",
      en: "English",
      vi: "Tiếng Việt",
    };
    return labels[lang] || lang.toUpperCase();
  };

  const numColumns = isTablet ? 4 : 2;

  const renderBookItem = ({ item }: { item: Book }) => <BookCard book={item} />;

  const renderLanguageSection = (language: string) => {
    const languageBooks = booksByLanguage[language];
    if (languageBooks.length === 0) return null;

    return (
      <View key={language} style={styles.section}>
        <SectionHeader title={getLanguageLabel(language)} />
        <FlatList
          data={languageBooks}
          renderItem={renderBookItem}
          keyExtractor={(item) => item.slug}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.bookList}
        />
      </View>
    );
  };

  const renderContent = () => {
    if (loading) {
      return (
        <View style={styles.loadingContainer}>
          <FlatList
            data={Array.from({ length: 6 })}
            renderItem={() => <BookCardSkeleton />}
            keyExtractor={(_, index) => `skeleton-${index}`}
            numColumns={numColumns}
            contentContainerStyle={styles.bookList}
            scrollEnabled={false}
          />
        </View>
      );
    }

    if (error) {
      return (
        <EmptyState
          message="Failed to load books. Please try again."
          icon="alert-circle-outline"
        />
      );
    }

    if (languageKeys.length === 0) {
      return (
        <EmptyState
          message={
            searchQuery
              ? `No books found for "${searchQuery}"`
              : "No books available"
          }
          icon="library-outline"
        />
      );
    }

    return (
      <FlatList
        data={languageKeys}
        renderItem={({ item }) => renderLanguageSection(item)}
        keyExtractor={(item) => `lang-${item}`}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      />
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      <View style={[styles.header, { backgroundColor: colors.background }]}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search books..."
        />
      </View>
      <View style={styles.content}>{renderContent()}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  bookList: {
    paddingVertical: Spacing.xs,
  },
  loadingContainer: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },
});
