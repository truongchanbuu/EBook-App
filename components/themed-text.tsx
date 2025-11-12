import React from "react";
import { Text, TextProps, StyleSheet } from "react-native";
import { useTheme } from "@react-navigation/native";
import { Typography } from "@/constants/typography";
import { LightColors, DarkColors } from "@/constants/color";

export type ThemedTextProps = TextProps & {
  variant?:
    | "body"
    | "title"
    | "subtitle"
    | "heading"
    | "caption"
    | "link"
    | "semibold";
  lightColor?: string;
  darkColor?: string;
};

export function ThemedText({
  style,
  variant = "body",
  lightColor,
  darkColor,
  ...rest
}: ThemedTextProps) {
  const { dark, colors } = useTheme();

  const textColor =
    dark && darkColor
      ? darkColor
      : !dark && lightColor
      ? lightColor
      : colors.text;

  const textStyle = [
    styles.base,
    variant === "body" && styles.body,
    variant === "title" && styles.title,
    variant === "subtitle" && styles.subtitle,
    variant === "heading" && styles.heading,
    variant === "caption" && styles.caption,
    variant === "link" && [
      styles.link,
      { color: dark ? DarkColors.primary : LightColors.primary },
    ],
    variant === "semibold" && styles.semibold,
    { color: textColor },
    style,
  ];

  return <Text style={textStyle} {...rest} />;
}

const styles = StyleSheet.create({
  base: {
    fontFamily: Typography.family.regular,
  },
  body: {
    fontSize: Typography.size.body,
    lineHeight: Typography.lineHeight.md,
  },
  semibold: {
    fontFamily: Typography.family.medium,
    fontSize: Typography.size.body,
    lineHeight: Typography.lineHeight.md,
  },
  title: {
    fontFamily: Typography.family.bold,
    fontSize: Typography.size.title,
    lineHeight: Typography.lineHeight.lg,
  },
  subtitle: {
    fontFamily: Typography.family.medium,
    fontSize: Typography.size.lg,
  },
  heading: {
    fontFamily: Typography.family.bold,
    fontSize: Typography.size.heading,
  },
  caption: {
    fontFamily: Typography.family.regular,
    fontSize: Typography.size.caption,
    lineHeight: Typography.lineHeight.sm,
  },
  link: {
    fontFamily: Typography.family.medium,
    fontSize: Typography.size.md,
    textDecorationLine: "underline",
  },
});
