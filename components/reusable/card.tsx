import { Borders, Colors, Paddings, Shadows } from "@/constants/theme";
import { StyleSheet, View, ViewStyle } from "react-native";

import React from "react";

export type CardMode = "primary" | "secondary";
export type CardShadow = 0 | 1 | 2;

export interface CardProps {
  children: React.ReactNode;
  mode?: CardMode;
  border?: boolean;
  shadow?: CardShadow;
  width?: number | string;
  height?: number | string;
  style?: ViewStyle;
}

export const Card: React.FC<CardProps> = ({
  children,
  mode = "primary",
  border = false,
  shadow = 1,
  width,
  height,
  style,
}) => {
  return (
    <View
      style={[
        styles.card,
        mode === "primary" ? styles.primary : styles.secondary,
        border && styles.border,
        shadow === 1 && styles.shadow1,
        shadow === 2 && styles.shadow2,
        width !== undefined && { width: width as number },
        height !== undefined && { height: height as number },
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: "100%",
    borderRadius: Borders.radius.sm,
    padding: Paddings.base,
  },
  primary: {
    backgroundColor: Colors.gray0,
  },
  secondary: {
    backgroundColor: Colors.gray50,
  },
  border: {
    borderWidth: Borders.thickness.sm,
    borderColor: Colors.gray200,
  },
  shadow1: Shadows.sm,
  shadow2: Shadows.md,
});
