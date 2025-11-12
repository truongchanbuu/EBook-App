import { useTheme as useNavigationTheme } from "@react-navigation/native";
import { useAppTheme } from "./useAppTheme";
import { LightColors, DarkColors } from "@/constants/color";

export function useTheme() {
  const { scheme } = useAppTheme();
  const navigationTheme = useNavigationTheme();
  
  const colors = scheme === "dark" ? DarkColors : LightColors;
  
  return {
    colors: {
      ...navigationTheme.colors,
      ...colors,
    },
    scheme,
  };
}

