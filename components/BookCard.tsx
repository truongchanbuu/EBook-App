import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  useWindowDimensions,
} from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import { Book } from "@/types";
import { useTheme } from "@/hooks/useTheme";
import { Typography } from "@/constants/typography";
import { Spacing } from "@/constants/spacing";

interface BookCardProps {
  book: Book;
}

export const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const isTablet = width > 800;
  const cardWidth = isTablet ? 180 : 140;

  const handlePress = () => {
    router.push(`/book/${book.slug}`);
  };

  const getLanguageLabel = (lang: string) => {
    const labels: Record<string, string> = {
      ja: "日本語",
      en: "English",
      vi: "Tiếng Việt",
    };
    return labels[lang] || lang.toUpperCase();
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.surface,
          width: cardWidth,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: book.cover_image }}
          style={styles.coverImage}
          contentFit="cover"
          transition={200}
        />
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
      </View>
      <View style={styles.content}>
        <Text
          style={[
            styles.title,
            {
              color: colors.text,
              fontFamily: Typography.family.bold,
            },
          ]}
          numberOfLines={2}
        >
          {book.title}
        </Text>
        <Text
          style={[
            styles.author,
            {
              color: colors.subtitle,
              fontFamily: Typography.family.regular,
            },
          ]}
          numberOfLines={1}
        >
          {book.author}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    marginBottom: Spacing.lg,
    marginRight: Spacing.md,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  imageContainer: {
    position: "relative",
    width: "100%",
    aspectRatio: 2 / 3,
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: Spacing.sm,
  },
  coverImage: {
    width: "100%",
    height: "100%",
  },
  languageTag: {
    position: "absolute",
    top: Spacing.xs,
    right: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: 8,
  },
  languageText: {
    fontSize: Typography.size.xs,
  },
  content: {
    padding: Spacing.sm,
  },
  title: {
    fontSize: Typography.size.md,
    lineHeight: Typography.lineHeight.md,
    marginBottom: Spacing.xs,
    minHeight: Typography.lineHeight.md * 2,
  },
  author: {
    fontSize: Typography.size.sm,
    lineHeight: Typography.lineHeight.sm,
  },
});

