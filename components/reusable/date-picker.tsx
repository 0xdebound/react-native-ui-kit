import React, { useEffect, useMemo } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { WheelPicker, WheelPickerItem } from "./wheel-picker";

import { Spacings } from "../../constants/theme";
import { Text } from "./text";

export interface DatePickerProps {
  selectedDate?: Date;
  onDateChange?: (date: Date) => void;
  minYear?: number;
  maxYear?: number;
  itemHeight?: number;
  visibleItemCount?: number;
  style?: ViewStyle;
}

const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

// Check if a year is a leap year
const isLeapYear = (year: number): boolean => {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
};

// Get the number of days in a specific month and year
const getDaysInMonth = (month: number, year: number): number => {
  if (month === 1) {
    // February (0-indexed)
    return isLeapYear(year) ? 29 : 28;
  }
  return DAYS_IN_MONTH[month];
};

export const DatePicker: React.FC<DatePickerProps> = ({
  selectedDate = new Date(),
  onDateChange,
  minYear = 1900,
  maxYear = 2100,
  itemHeight = 50,
  visibleItemCount = 5,
  style,
}) => {
  const [selectedMonth, setSelectedMonth] = React.useState(
    selectedDate.getMonth() + 1 // Convert to 1-based for display
  );
  const [selectedDay, setSelectedDay] = React.useState(selectedDate.getDate());
  const [selectedYear, setSelectedYear] = React.useState(
    selectedDate.getFullYear()
  );

  // Generate year options
  const yearOptions: WheelPickerItem[] = useMemo(() => {
    const years: WheelPickerItem[] = [];
    for (let year = minYear; year <= maxYear; year++) {
      years.push({
        value: year,
        label: year.toString(),
      });
    }
    return years;
  }, [minYear, maxYear]);

  // Generate month options (1-12)
  const monthOptions: WheelPickerItem[] = useMemo(() => {
    const months: WheelPickerItem[] = [];
    for (let month = 1; month <= 12; month++) {
      months.push({
        value: month,
        label: month.toString().padStart(2, "0"),
      });
    }
    return months;
  }, []);

  // Generate day options based on selected month and year
  const dayOptions: WheelPickerItem[] = useMemo(() => {
    const daysInMonth = getDaysInMonth(selectedMonth - 1, selectedYear); // Convert back to 0-based for calculation
    const days: WheelPickerItem[] = [];
    for (let day = 1; day <= daysInMonth; day++) {
      days.push({
        value: day,
        label: day.toString().padStart(2, "0"),
      });
    }
    return days;
  }, [selectedMonth, selectedYear]);

  // Adjust day if it exceeds the days in the selected month
  useEffect(() => {
    const maxDay = getDaysInMonth(selectedMonth - 1, selectedYear); // Convert back to 0-based for calculation
    if (selectedDay > maxDay) {
      setSelectedDay(maxDay);
    }
  }, [selectedMonth, selectedYear]);

  // Notify parent of date change
  useEffect(() => {
    if (onDateChange) {
      const newDate = new Date(selectedYear, selectedMonth - 1, selectedDay); // Convert back to 0-based for Date constructor
      onDateChange(newDate);
    }
  }, [selectedMonth, selectedDay, selectedYear, onDateChange]);

  const handleYearChange = (value: string | number) => {
    setSelectedYear(value as number);
  };

  const handleMonthChange = (value: string | number) => {
    setSelectedMonth(value as number);
  };

  const handleDayChange = (value: string | number) => {
    setSelectedDay(value as number);
  };

  return (
    <View style={[styles.container, style]}>
      <View style={styles.pickerColumn}>
        <Text size={3} boldness={2} lightness={3} style={styles.label}>
          Year
        </Text>
        <WheelPicker
          items={yearOptions}
          selectedValue={selectedYear}
          onValueChange={handleYearChange}
          width={100}
          itemHeight={itemHeight}
          visibleItemCount={visibleItemCount}
        />
      </View>
      <View style={styles.pickerColumn}>
        <Text size={3} boldness={2} lightness={3} style={styles.label}>
          Month
        </Text>
        <WheelPicker
          items={monthOptions}
          selectedValue={selectedMonth}
          onValueChange={handleMonthChange}
          width={80}
          itemHeight={itemHeight}
          visibleItemCount={visibleItemCount}
        />
      </View>
      <View style={styles.pickerColumn}>
        <Text size={3} boldness={2} lightness={3} style={styles.label}>
          Date
        </Text>
        <WheelPicker
          items={dayOptions}
          selectedValue={selectedDay}
          onValueChange={handleDayChange}
          width={80}
          itemHeight={itemHeight}
          visibleItemCount={visibleItemCount}
        />
      </View>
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
