import React from "react";
import { Pressable, PressableProps } from "react-native";
import { BottomTabBarButtonProps } from "@react-navigation/bottom-tabs";
import * as Haptics from "expo-haptics";

export const HapticTabButton = (props: BottomTabBarButtonProps) => {
  const { onPress, ...rest } = props;

  const handlePress: PressableProps["onPress"] = (e) => {
    Haptics.selectionAsync();
    onPress?.(e);
  };

  return (
    <Pressable
      {...(rest as PressableProps)} // 👈 ép kiểu hợp lệ
      android_ripple={{ color: "#ccc" }}
      onPress={handlePress}
    />
  );
};
