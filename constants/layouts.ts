import { Platform, StatusBar } from "react-native";

export const Layout = {
  // Common header sizes
  HEADER_HEIGHT: 250,
  SMALL_HEADER_HEIGHT: 120,
  MEDIUM_HEADER_HEIGHT: 180,

  // Navigation
  TABBAR_HEIGHT: 60,
  NAVBAR_HEIGHT: Platform.OS === "ios" ? 88 : 56,

  // Safe areas
  STATUS_BAR_HEIGHT: StatusBar.currentHeight ?? 24,

  // Border & radius
  RADIUS: {
    sm: 6,
    md: 10,
    lg: 16,
  },

  // Shadow / elevation
  ELEVATION: {
    card: 2,
    modal: 8,
  },
};
