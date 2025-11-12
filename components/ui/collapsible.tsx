import React, { PropsWithChildren, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useTheme } from "@react-navigation/native";
import { Typography } from "@/constants/typography";
import { Spacing } from "@/constants/spacing";

type CollapsibleProps = PropsWithChildren<{
  title: string;
}>;

export function Collapsible({ children, title }: CollapsibleProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { colors } = useTheme();

  return (
    <View style={{ marginBottom: Spacing.md }}>
      <TouchableOpacity
        onPress={() => setIsOpen(!isOpen)}
        activeOpacity={0.8}
        style={styles.header}
      >
        <MaterialIcons
          name="chevron-right"
          size={20}
          color={colors.text}
          style={{
            transform: [{ rotate: isOpen ? "90deg" : "0deg" }],
            marginRight: Spacing.xs,
          }}
        />
        <View style={{ flex: 1 }}>
          <Text
            style={{
              color: colors.text,
              fontFamily: Typography.family.medium,
              fontSize: Typography.size.md,
            }}
          >
            {title}
          </Text>
        </View>
      </TouchableOpacity>

      {isOpen && (
        <View
          style={[
            styles.content,
            { borderLeftColor: colors.border, borderLeftWidth: 1 },
          ]}
        >
          {children}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.xs,
  },
  content: {
    marginLeft: Spacing.lg,
    marginTop: Spacing.sm,
  },
});
