import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
  ActivityIndicator,
  Alert,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useBookDetail } from "@/hooks/useBookDetail";
import { useTheme } from "@/hooks/useTheme";
import { Typography } from "@/constants/typography";
import { Spacing } from "@/constants/spacing";
import { addFavorite, downloadBook } from "@/api/bookApi";
import * as SecureStore from "expo-secure-store";

const DEVICE_UUID_KEY = "device_uuid";

async function getDeviceUUID(): Promise<string> {
  try {
    let uuid = await SecureStore.getItemAsync(DEVICE_UUID_KEY);
    if (!uuid) {
      // Generate a simple UUID if not exists
      uuid =
        Date.now().toString(36) +
        Math.random().toString(36).substring(2, 15) +
        Math.random().toString(36).substring(2, 15);
      await SecureStore.setItemAsync(DEVICE_UUID_KEY, uuid);
    }
    return uuid;
  } catch (error) {
    // Fallback to a session-based UUID if SecureStore fails
    console.error("Error getting device UUID:", error);
    return `device-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
  }
}

export default function BookDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { book, loading, error } = useBookDetail(slug || "");
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const isTablet = width > 800;
  const [isDownloading, setIsDownloading] = useState(false);
  const [isAddingFavorite, setIsAddingFavorite] = useState(false);

  const getLanguageLabel = (lang: string) => {
    const labels: Record<string, string> = {
      ja: "日本語",
      en: "English",
      vi: "Tiếng Việt",
    };
    return labels[lang] || lang.toUpperCase();
  };

  const handleDownload = async () => {
    if (!book) return;

    setIsDownloading(true);
    try {
      const result = await downloadBook(book.slug);
      if (result && result.url) {
        Alert.alert(
          "Download",
          `Download URL: ${result.url}\n\nNote: This is a mock URL. In a real app, this would download the book file.`,
          [{ text: "OK" }]
        );
      } else {
        Alert.alert("Error", "Failed to get download URL");
      }
    } catch (err) {
      Alert.alert("Error", "Failed to download book");
      console.error("Download error:", err);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleAddFavorite = async () => {
    if (!book) return;

    setIsAddingFavorite(true);
    try {
      const uuid = await getDeviceUUID();
      const success = await addFavorite(uuid, book.slug);
      if (success) {
        Alert.alert("Success", "Book added to favorites");
      } else {
        Alert.alert("Error", "Failed to add book to favorites");
      }
    } catch (err) {
      Alert.alert("Error", "Failed to add book to favorites");
      console.error("Add favorite error:", err);
    } finally {
      setIsAddingFavorite(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background }]}
        edges={["top"]}
      >
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  if (error || !book) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background }]}
        edges={["top"]}
      >
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={64} color={colors.subtitle} />
          <Text
            style={[
              styles.errorText,
              {
                color: colors.subtitle,
                fontFamily: Typography.family.regular,
              },
            ]}
          >
            {error || "Book not found"}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header with back button */}
        <View style={styles.header}>
          <Pressable
            style={({ pressed }) => [
              styles.backButton,
              {
                backgroundColor: colors.surface,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </Pressable>
        </View>

        {/* Book Cover */}
        <View style={styles.coverContainer}>
          <View
            style={[
              styles.coverWrapper,
              {
                backgroundColor: colors.surface,
                shadowColor: "#000",
              },
            ]}
          >
            <Image
              source={{ uri: book.cover_image }}
              style={styles.coverImage}
              contentFit="cover"
              transition={200}
            />
          </View>
        </View>

        {/* Book Info */}
        <View style={styles.infoContainer}>
          {/* Language Tag */}
          <View
            style={[
              styles.languageTag,
              { backgroundColor: colors.primary },
            ]}
          >
            <Text
              style={[
                styles.languageText,
                {
                  color: colors.background,
                  fontFamily: Typography.family.medium,
                },
              ]}
            >
              {getLanguageLabel(book.language)}
            </Text>
          </View>

          {/* Title */}
          <Text
            style={[
              styles.title,
              {
                color: colors.text,
                fontFamily: Typography.family.bold,
              },
            ]}
          >
            {book.title}
          </Text>

          {/* Author */}
          <Text
            style={[
              styles.author,
              {
                color: colors.subtitle,
                fontFamily: Typography.family.regular,
              },
            ]}
          >
            {book.author}
          </Text>

          {/* Description */}
          <Text
            style={[
              styles.description,
              {
                color: colors.text,
                fontFamily: Typography.family.regular,
              },
            ]}
          >
            {book.description}
          </Text>

          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                styles.downloadButton,
                {
                  backgroundColor: colors.primary,
                  opacity: pressed || isDownloading || isAddingFavorite ? 0.7 : 1,
                },
              ]}
              onPress={handleDownload}
              disabled={isDownloading || isAddingFavorite}
            >
              {isDownloading ? (
                <ActivityIndicator size="small" color={colors.background} />
              ) : (
                <>
                  <Ionicons name="download-outline" size={20} color={colors.background} />
                  <Text
                    style={[
                      styles.buttonText,
                      {
                        color: colors.background,
                        fontFamily: Typography.family.medium,
                      },
                    ]}
                  >
                    Download
                  </Text>
                </>
              )}
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.button,
                styles.favoriteButton,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  opacity: pressed || isDownloading || isAddingFavorite ? 0.7 : 1,
                },
              ]}
              onPress={handleAddFavorite}
              disabled={isDownloading || isAddingFavorite}
            >
              {isAddingFavorite ? (
                <ActivityIndicator size="small" color={colors.primary} />
              ) : (
                <>
                  <Ionicons name="heart-outline" size={20} color={colors.primary} />
                  <Text
                    style={[
                      styles.buttonText,
                      {
                        color: colors.primary,
                        fontFamily: Typography.family.medium,
                      },
                    ]}
                  >
                    Add to Favorites
                  </Text>
                </>
              )}
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing.xxl,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: Spacing.xl,
  },
  errorText: {
    fontSize: Typography.size.md,
    marginTop: Spacing.lg,
    textAlign: "center",
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  coverContainer: {
    alignItems: "center",
    marginVertical: Spacing.xl,
    paddingHorizontal: Spacing.lg,
  },
  coverWrapper: {
    borderRadius: 12,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  coverImage: {
    width: 200,
    height: 300,
    borderRadius: 12,
  },
  infoContainer: {
    paddingHorizontal: Spacing.lg,
  },
  languageTag: {
    alignSelf: "flex-start",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: 8,
    marginBottom: Spacing.md,
  },
  languageText: {
    fontSize: Typography.size.sm,
  },
  title: {
    fontSize: Typography.size.xl,
    lineHeight: Typography.lineHeight.lg,
    marginBottom: Spacing.sm,
  },
  author: {
    fontSize: Typography.size.md,
    lineHeight: Typography.lineHeight.md,
    marginBottom: Spacing.lg,
  },
  description: {
    fontSize: Typography.size.md,
    lineHeight: Typography.lineHeight.md,
    marginBottom: Spacing.xl,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: Spacing.md,
    marginTop: Spacing.lg,
  },
  button: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: 12,
    minHeight: 44,
    gap: Spacing.sm,
  },
  downloadButton: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  favoriteButton: {
    borderWidth: 2,
  },
  buttonText: {
    fontSize: Typography.size.md,
  },
});
