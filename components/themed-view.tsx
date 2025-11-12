import React from "react";
import { View, ViewProps } from "react-native";
import { useTheme } from "@react-navigation/native";

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedView({
  style,
  lightColor,
  darkColor,
  ...otherProps
}: ThemedViewProps) {
  const { dark, colors } = useTheme();

  const backgroundColor =
    dark && darkColor
      ? darkColor
      : !dark && lightColor
      ? lightColor
      : colors.background;

  return <View style={[{ backgroundColor }, style]} {...otherProps} />;
}
