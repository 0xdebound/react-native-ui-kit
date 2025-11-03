import React from "react";
import { Spacings } from "@/constants/theme";
import { View } from "react-native";

interface SpaceProps {
  spacing?: number;
  direction?: "vertical" | "horizontal";
}

export const Space: React.FC<SpaceProps> = ({
  spacing = 1,
  direction = "vertical",
}) => {
  const size = spacing * Spacings.xs;

  return (
    <View
      style={
        direction === "vertical"
          ? { marginVertical: size }
          : { marginHorizontal: size }
      }
    />
  );
};
