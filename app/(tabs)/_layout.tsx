import React from "react";
import { Tabs } from "expo-router";
import { Pressable } from "react-native";
import { useTheme } from "@react-navigation/native";
import { useAppTheme } from "@/hooks/useAppTheme";
import { Spacing } from "@/constants/spacing";
import { Typography } from "@/constants/typography";
import { MaterialIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { HapticTabButton } from "@/components/haptic-tab-button";

export default function TabLayout() {
  const { scheme } = useAppTheme();
  const { colors } = useTheme();

  const handleHaptic = () => {
    Haptics.selectionAsync();
  };

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.text + "90",
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
          paddingBottom: Spacing.sm,
          paddingTop: Spacing.xs,
          height: 64,
        },
        tabBarLabelStyle: {
          fontFamily: Typography.family.medium,
          fontSize: Typography.size.sm,
        },
        tabBarButton: (props) => (
          <HapticTabButton
            {...props}
            android_ripple={{ color: colors.border }}
            onPress={(e) => {
              handleHaptic();
              props.onPress?.(e);
            }}
          />
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <MaterialIcons
              name={focused ? "home-filled" : "home"}
              size={24}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: "Library",
          tabBarIcon: ({ color, focused }) => (
            <MaterialIcons
              name={focused ? "favorite" : "favorite-border"}
              size={24}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, focused }) => (
            <MaterialIcons
              name={focused ? "settings" : "settings-input-composite"}
              size={24}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
