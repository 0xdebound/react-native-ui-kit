import { StyleSheet, View, ViewStyle } from "react-native";

import { Colors } from "../../constants/theme";
import React from "react";
import SliderLib from "@react-native-community/slider";

export interface SliderProps {
  value: number;
  minValue?: number;
  maxValue?: number;
  step?: number;
  onValueChange: (value: number) => void;
  style?: ViewStyle;
}

export const Slider: React.FC<SliderProps> = ({
  value,
  minValue = 0,
  maxValue = 100,
  step = 1,
  onValueChange,
  style,
}) => {
  const handleValueChange = (newValue: number) => {
    const steppedValue = Math.round(newValue / step) * step;
    onValueChange(steppedValue);
  };

  return (
    <View style={[styles.container, style]}>
      <SliderLib
        value={value}
        minimumValue={minValue}
        maximumValue={maxValue}
        onValueChange={handleValueChange}
        minimumTrackTintColor={Colors.gray1000}
        maximumTrackTintColor={Colors.gray200}
        thumbTintColor={Colors.gray0}
        style={styles.slider}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  slider: {
    width: "100%",
    height: 40,
  },
});
