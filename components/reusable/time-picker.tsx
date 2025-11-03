import React, { useEffect, useMemo } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { WheelPicker, WheelPickerItem } from "./wheel-picker";

import { Spacings } from "../../constants/theme";
import { Text } from "./text";

export interface TimePickerProps {
  selectedTime?: Date;
  onTimeChange?: (time: Date) => void;
  use24HourFormat?: boolean;
  secondsIncluded?: boolean;
  itemHeight?: number;
  visibleItemCount?: number;
  style?: ViewStyle;
}

type Period = "AM" | "PM";

export const TimePicker: React.FC<TimePickerProps> = ({
  selectedTime = new Date(),
  onTimeChange,
  use24HourFormat = false,
  secondsIncluded = false,
  itemHeight = 40,
  visibleItemCount = 5,
  style,
}) => {
  const [selectedHour, setSelectedHour] = React.useState(
    use24HourFormat
      ? selectedTime.getHours()
      : selectedTime.getHours() % 12 || 12
  );
  const [selectedMinute, setSelectedMinute] = React.useState(
    selectedTime.getMinutes()
  );
  const [selectedSecond, setSelectedSecond] = React.useState(
    selectedTime.getSeconds()
  );
  const [selectedPeriod, setSelectedPeriod] = React.useState<Period>(
    selectedTime.getHours() >= 12 ? "PM" : "AM"
  );

  // Generate hour options based on format
  const hourOptions: WheelPickerItem[] = useMemo(() => {
    if (use24HourFormat) {
      // 24-hour format: 0-23
      return Array.from({ length: 24 }, (_, i) => ({
        value: i,
        label: i.toString().padStart(2, "0"),
      }));
    } else {
      // 12-hour format: 1-12
      return Array.from({ length: 12 }, (_, i) => ({
        value: i + 1,
        label: (i + 1).toString().padStart(2, "0"),
      }));
    }
  }, [use24HourFormat]);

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

  // Period options (AM/PM)
  const periodOptions: WheelPickerItem[] = useMemo(
    () => [
      { value: "AM", label: "AM" },
      { value: "PM", label: "PM" },
    ],
    []
  );

  // Notify parent of time change
  useEffect(() => {
    if (onTimeChange) {
      let hour24 = selectedHour;

      if (!use24HourFormat) {
        // Convert 12-hour to 24-hour format
        if (selectedPeriod === "AM") {
          hour24 = selectedHour === 12 ? 0 : selectedHour;
        } else {
          hour24 = selectedHour === 12 ? 12 : selectedHour + 12;
        }
      }

      const newTime = new Date();
      newTime.setHours(hour24, selectedMinute, selectedSecond, 0);
      onTimeChange(newTime);
    }
  }, [
    selectedHour,
    selectedMinute,
    selectedSecond,
    selectedPeriod,
    use24HourFormat,
    onTimeChange,
  ]);

  const handleHourChange = (value: string | number) => {
    setSelectedHour(value as number);
  };

  const handleMinuteChange = (value: string | number) => {
    setSelectedMinute(value as number);
  };

  const handleSecondChange = (value: string | number) => {
    setSelectedSecond(value as number);
  };

  const handlePeriodChange = (value: string | number) => {
    setSelectedPeriod(value as Period);
  };

  return (
    <View style={[styles.container, style]}>
      {/* Hour Picker */}
      <View style={styles.pickerColumn}>
        <Text size={3} boldness={2} lightness={3} style={styles.label}>
          Hour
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
          Min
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
            Sec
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

      {/* Period Picker (AM/PM) for 12-hour format */}
      {!use24HourFormat && (
        <View style={styles.pickerColumn}>
          <Text size={3} boldness={2} lightness={3} style={styles.label}>
            AM/PM
          </Text>
          <WheelPicker
            items={periodOptions}
            selectedValue={selectedPeriod}
            onValueChange={handlePeriodChange}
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
