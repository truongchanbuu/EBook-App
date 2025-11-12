import React from "react";
import { View, StyleSheet, useWindowDimensions } from "react-native";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/spacing";

export const BookCardSkeleton: React.FC = () => {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const isTablet = width > 800;
  const cardWidth = isTablet ? 180 : 140;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          width: cardWidth,
        },
      ]}
    >
      <View
        style={[
          styles.imageSkeleton,
          {
            backgroundColor: colors.border,
          },
        ]}
      />
      <View style={styles.content}>
        <View
          style={[
            styles.titleSkeleton,
            {
              backgroundColor: colors.border,
            },
          ]}
        />
        <View
          style={[
            styles.authorSkeleton,
            {
              backgroundColor: colors.border,
            },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    marginBottom: Spacing.lg,
    marginRight: Spacing.md,
  },
  imageSkeleton: {
    width: "100%",
    aspectRatio: 2 / 3,
    borderRadius: 12,
    marginBottom: Spacing.sm,
    opacity: 0.3,
  },
  content: {
    padding: Spacing.sm,
  },
  titleSkeleton: {
    height: 16,
    borderRadius: 4,
    marginBottom: Spacing.xs,
    opacity: 0.3,
  },
  authorSkeleton: {
    height: 12,
    borderRadius: 4,
    width: "60%",
    opacity: 0.3,
  },
});

