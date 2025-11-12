import React, { PropsWithChildren, ReactElement } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
  useScrollOffset,
} from "react-native-reanimated";
import { useTheme } from "@react-navigation/native";

import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/spacing";
import { Layout } from "@/constants/layouts";

const HEADER_HEIGHT = Layout.HEADER_HEIGHT;
type ParallaxScrollViewProps = PropsWithChildren<{
  headerImage: ReactElement;
  headerBackgroundColor?: { light: string; dark: string };
}>;

export default function ParallaxScrollView({
  children,
  headerImage,
  headerBackgroundColor,
}: ParallaxScrollViewProps) {
  const { dark, colors } = useTheme();
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollOffset = useScrollOffset(scrollRef);

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: interpolate(
          scrollOffset.value,
          [-HEADER_HEIGHT, 0, HEADER_HEIGHT],
          [-HEADER_HEIGHT / 2, 0, HEADER_HEIGHT * 0.75]
        ),
      },
      {
        scale: interpolate(
          scrollOffset.value,
          [-HEADER_HEIGHT, 0, HEADER_HEIGHT],
          [2, 1, 1]
        ),
      },
    ],
  }));

  const bgColor =
    dark && headerBackgroundColor
      ? headerBackgroundColor.dark
      : !dark && headerBackgroundColor
      ? headerBackgroundColor.light
      : colors.card;

  return (
    <Animated.ScrollView
      ref={scrollRef}
      scrollEventThrottle={16}
      style={{ flex: 1, backgroundColor: colors.background }}
    >
      {/* Header */}
      <Animated.View
        style={[
          styles.header,
          { backgroundColor: bgColor },
          headerAnimatedStyle,
        ]}
      >
        {headerImage}
      </Animated.View>

      {/* Content */}
      <ThemedView style={styles.content}>{children}</ThemedView>
    </Animated.ScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    height: HEADER_HEIGHT,
    overflow: "hidden",
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xxl,
    gap: Spacing.md,
  },
});
