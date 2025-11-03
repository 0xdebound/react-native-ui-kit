import { Switch as RNSwitch, ViewStyle } from "react-native";

import React from "react";

interface SwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
  trackColorActive?: string;
  trackColorInactive?: string;
  thumbColor?: string;
  style?: ViewStyle;
}

export const Switch: React.FC<SwitchProps> = ({
  value,
  onValueChange,
  disabled = false,
  trackColorActive = "#000000",
  trackColorInactive = "#E5E5E7",
  thumbColor = "#FFFFFF",
  style,
}) => {
  return (
    <RNSwitch
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
      trackColor={{
        false: trackColorInactive,
        true: trackColorActive,
      }}
      thumbColor={thumbColor}
      style={[
        {
          transform: [{ scaleX: 1.1 }, { scaleY: 1.1 }],
        },
        style,
      ]}
    />
  );
};
