import React, { useEffect } from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";
import { useAppTheme } from "@/hooks/useAppTheme";
import { LightTheme, DarkAppTheme } from "@/constants/theme";
import { Spacing } from "@/constants/spacing";
import { Typography } from "@/constants/typography";

SplashScreen.preventAutoHideAsync();

export default function SplashManager({ onReady }: { onReady: () => void }) {
  const { scheme, loadTheme, isThemeLoaded } = useAppTheme();
  const theme = scheme === "dark" ? DarkAppTheme : LightTheme;
  const { colors } = theme;

  const [fontsLoaded] = useFonts({
    [Typography.family
      .regular]: require("@/assets/fonts/NotoSansJP-Regular.ttf"),
    [Typography.family.medium]: require("@/assets/fonts/NotoSansJP-Medium.ttf"),
    [Typography.family.bold]: require("@/assets/fonts/NotoSansJP-Bold.ttf"),
  });

  useEffect(() => {
    loadTheme();
  }, []);

  useEffect(() => {
    if (fontsLoaded && isThemeLoaded) {
      const timer = setTimeout(async () => {
        await SplashScreen.hideAsync();
        onReady();
      }, 400);

      return () => clearTimeout(timer);
    }
  }, [fontsLoaded, isThemeLoaded]);

  if (!fontsLoaded || !isThemeLoaded) return null;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background, padding: Spacing.xl },
      ]}
    >
      <Image
        source={require("@/assets/images/splash-icon.png")}
        style={{
          width: 180,
          height: 180,
          marginBottom: Spacing.md,
          tintColor: colors.primary,
        }}
        resizeMode="contain"
      />
      <Text
        style={{
          fontFamily: Typography.family.medium,
          fontSize: Typography.size.body,
          color: colors.text,
          letterSpacing: 0.8,
        }}
      >
        読み込み中...
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
});
