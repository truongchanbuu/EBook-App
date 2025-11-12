import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { Typography } from "@/constants/typography";
import { Spacing } from "@/constants/spacing";

interface EmptyStateProps {
  message: string;
  icon?: keyof typeof Ionicons.glyphMap;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  message,
  icon = "library-outline",
}) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Ionicons
        name={icon}
        size={64}
        color={colors.subtitle}
        style={styles.icon}
      />
      <Text
        style={[
          styles.message,
          {
            color: colors.subtitle,
            fontFamily: Typography.family.regular,
          },
        ]}
      >
        {message}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.xxl * 2,
    paddingHorizontal: Spacing.xl,
  },
  icon: {
    marginBottom: Spacing.lg,
    opacity: 0.5,
  },
  message: {
    fontSize: Typography.size.md,
    textAlign: "center",
    lineHeight: Typography.lineHeight.md,
  },
});
