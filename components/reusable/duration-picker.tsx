import React, { useEffect, useMemo } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { WheelPicker, WheelPickerItem } from "./wheel-picker";

import { Spacings } from "@/constants/theme";
import { Text } from "./text";

export interface DurationPickerProps {
  selectedDuration?: number; // Duration in seconds
  onDurationChange?: (durationInSeconds: number) => void;
  secondsIncluded?: boolean;
  maxHours?: number;
  itemHeight?: number;
  visibleItemCount?: number;
  style?: ViewStyle;
}

export const DurationPicker: React.FC<DurationPickerProps> = ({
  selectedDuration = 0,
  onDurationChange,
  secondsIncluded = false,
  maxHours = 23,
  itemHeight = 40,
  visibleItemCount = 5,
  style,
}) => {
  // Convert duration in seconds to hours, minutes, seconds
  const initialHours = Math.floor(selectedDuration / 3600);
  const initialMinutes = Math.floor((selectedDuration % 3600) / 60);
  const initialSeconds = selectedDuration % 60;

  const [selectedHour, setSelectedHour] = React.useState(initialHours);
  const [selectedMinute, setSelectedMinute] = React.useState(initialMinutes);
  const [selectedSecond, setSelectedSecond] = React.useState(initialSeconds);

  // Generate hour options (0 to maxHours)
  const hourOptions: WheelPickerItem[] = useMemo(
    () =>
      Array.from({ length: maxHours + 1 }, (_, i) => ({
        value: i,
        label: i.toString().padStart(2, "0"),
      })),
    [maxHours]
  );

  // Generate minute options (0-59)
  const minuteOptions: WheelPickerItem[] = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        value: i,
        label: i.toString().padStart(2, "0"),
      })),
    []
  );

  // Generate second options (0-59)
  const secondOptions: WheelPickerItem[] = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        value: i,
        label: i.toString().padStart(2, "0"),
      })),
    []
  );

  // Notify parent of duration change
  useEffect(() => {
    if (onDurationChange) {
      const totalSeconds =
        selectedHour * 3600 + selectedMinute * 60 + selectedSecond;
      onDurationChange(totalSeconds);
    }
  }, [selectedHour, selectedMinute, selectedSecond, onDurationChange]);

  const handleHourChange = (value: string | number) => {
    setSelectedHour(value as number);
  };

  const handleMinuteChange = (value: string | number) => {
    setSelectedMinute(value as number);
  };

  const handleSecondChange = (value: string | number) => {
    setSelectedSecond(value as number);
  };

  return (
    <View style={[styles.container, style]}>
      {/* Hour Picker */}
      <View style={styles.pickerColumn}>
        <Text size={3} boldness={2} lightness={3} style={styles.label}>
          Hours
        </Text>
        <WheelPicker
          items={hourOptions}
          selectedValue={selectedHour}
          onValueChange={handleHourChange}
          width={80}
          itemHeight={itemHeight}
          visibleItemCount={visibleItemCount}
        />
      </View>

      {/* Minute Picker */}
      <View style={styles.pickerColumn}>
        <Text size={3} boldness={2} lightness={3} style={styles.label}>
          Minutes
        </Text>
        <WheelPicker
          items={minuteOptions}
          selectedValue={selectedMinute}
          onValueChange={handleMinuteChange}
          width={80}
          itemHeight={itemHeight}
          visibleItemCount={visibleItemCount}
        />
      </View>

      {/* Second Picker (optional) */}
      {secondsIncluded && (
        <View style={styles.pickerColumn}>
          <Text size={3} boldness={2} lightness={3} style={styles.label}>
            Seconds
          </Text>
          <WheelPicker
            items={secondOptions}
            selectedValue={selectedSecond}
            onValueChange={handleSecondChange}
            width={80}
            itemHeight={itemHeight}
            visibleItemCount={visibleItemCount}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "center",
    gap: Spacings.sm,
  },
  pickerColumn: {
    alignItems: "center",
  },
  label: {
    textAlign: "center",
  },
});
