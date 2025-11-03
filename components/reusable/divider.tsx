import { Borders, Colors, Spacings } from "@/constants/theme";
import { StyleSheet, View, ViewStyle } from "react-native";

import React from "react";

interface DividerProps {
  orientation?: "horizontal" | "vertical";
  style?: ViewStyle;
}

export const Divider: React.FC<DividerProps> = ({
  orientation = "horizontal",
  style,
}) => {
  return (
    <View
      style={[
        styles.divider,
        orientation === "horizontal" ? styles.horizontal : styles.vertical,
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  divider: {
    backgroundColor: Colors.gray100,
    marginVertical: Spacings.md,
  },
  horizontal: {
    width: "100%",
    height: Borders.thickness.sm,
  },
  vertical: {
    width: Borders.thickness.sm,
    height: "100%",
  },
});
