import { DefaultTheme, DarkTheme, Theme } from "@react-navigation/native";
import { LightColors, DarkColors } from "./color";

export const LightTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: LightColors.primary,
    background: LightColors.background,
    text: LightColors.text,
    border: LightColors.border,
    card: LightColors.surface,
    notification: LightColors.primary,
  },
};

export const DarkAppTheme: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: DarkColors.primary,
    background: DarkColors.background,
    text: DarkColors.text,
    border: DarkColors.border,
    card: DarkColors.surface,
    notification: DarkColors.primary,
  },
};
