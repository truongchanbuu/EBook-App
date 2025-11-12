import { useColorScheme } from "react-native";
import { useThemeStore } from "@/stores/useThemeStore";

export function useAppTheme() {
  const systemScheme = useColorScheme();
  const { scheme, override, loadTheme, isThemeLoaded } = useThemeStore();

  const activeScheme = override ? scheme : systemScheme ?? "light";

  return { scheme: activeScheme, loadTheme, isThemeLoaded };
}
