import { useState } from "react";
import { Stack } from "expo-router";
import { ThemeProvider } from "@react-navigation/native";
import { LightTheme, DarkAppTheme } from "@/constants/theme";
import SplashManager from "@/app/splash/SplashScreen";
import { useAppTheme } from "@/hooks/useAppTheme";

export default function RootLayout() {
  const { scheme } = useAppTheme();
  const [ready, setReady] = useState(false);

  if (!ready) return <SplashManager onReady={() => setReady(true)} />;

  return (
    <ThemeProvider value={scheme === "dark" ? DarkAppTheme : LightTheme}>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "fade",
          contentStyle: {
            backgroundColor:
              scheme === "dark"
                ? DarkAppTheme.colors.background
                : LightTheme.colors.background,
          },
        }}
      />
    </ThemeProvider>
  );
}
