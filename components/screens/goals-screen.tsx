import { Colors, Margins, Spacings } from "@/constants/theme";
import { ScrollView, StyleSheet, View } from "react-native";
import { SelectableTags, TagItem } from "../reusable/selectable-tags";

import { DatePicker } from "../reusable/date-picker";
import { DurationPicker } from "../reusable/duration-picker";
import { Space } from "../reusable/space";
import { Text } from "../reusable/text";
import { TimePicker } from "../reusable/time-picker";
import { useState } from "react";

export function GoalsScreen() {
  // Date picker state
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const [selectedTimeWithSeconds, setSelectedTimeWithSeconds] = useState<Date>(
    new Date()
  );

  // Duration picker state (in seconds)
  const [selectedDuration, setSelectedDuration] = useState<number>(3665); // 1h 1m 5s
  useState<number>(7265); // 2h 1m 5s

  // Selectable tags state
  const [singleSelected, setSingleSelected] = useState<string>("savings");
  const [multipleSelected, setMultipleSelected] = useState<string[]>([
    "emergency",
    "vacation",
  ]);

  const goalTypes: TagItem[] = [
    { value: "savings", text: "Savings" },
    { value: "investment", text: "Investment" },
    { value: "debt", text: "Debt Payoff" },
    { value: "emergency", text: "Emergency Fund" },
  ];

  const goalCategories: TagItem[] = [
    { value: "emergency", text: "Emergency Fund", color: Colors.primary },
    { value: "vacation", text: "Vacation", color: "#FF6B6B" },
    { value: "house", text: "House Down Payment" },
    { value: "car", text: "Car Purchase" },
    { value: "education", text: "Education", color: "#FF6B6B" },
    { value: "retirement", text: "Retirement" },
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Date Picker Demo */}
        <View style={styles.section}>
          <Text size={3} boldness={3} lightness={4}>
            Date Picker Demo
          </Text>
          <Space spacing={4} />
          <DatePicker
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
            minYear={1950}
            maxYear={2050}
            itemHeight={40}
            visibleItemCount={5}
          />
        </View>

        {/* Time Picker Demo - With Seconds */}
        <View style={styles.section}>
          <Text size={3} boldness={3} lightness={4}>
            Time Picker (With Seconds)
          </Text>
          <Space spacing={4} />
          <TimePicker
            selectedTime={selectedTimeWithSeconds}
            onTimeChange={setSelectedTimeWithSeconds}
            use24HourFormat={false}
            secondsIncluded={true}
            itemHeight={40}
            visibleItemCount={5}
          />
        </View>

        {/* Duration Picker Demo - Without Seconds */}
        <View style={styles.section}>
          <Text size={3} boldness={3} lightness={4}>
            Duration Picker
          </Text>
          <Space spacing={4} />
          <DurationPicker
            selectedDuration={selectedDuration}
            onDurationChange={setSelectedDuration}
            secondsIncluded={true}
            maxHours={23}
            itemHeight={40}
            visibleItemCount={5}
          />
        </View>
        {/* Selectable Tags Demo - Single Selection */}
        <View style={styles.section}>
          <Text size={3} boldness={3} lightness={4}>
            Tag Demo (Single Selection)
          </Text>
          <Space />
          <SelectableTags
            tags={goalTypes}
            selectedValues={singleSelected}
            onSelectionChange={(selected) =>
              setSingleSelected(selected as string)
            }
            mode="single"
          />
        </View>

        {/* Selectable Tags Demo - Multiple Selection */}
        <View style={styles.section}>
          <Text size={3} boldness={3} lightness={4}>
            Tag Demo (Multiple Selection)
          </Text>
          <Space />
          <SelectableTags
            align="center"
            tags={goalCategories}
            selectedValues={multipleSelected}
            onSelectionChange={(selected) =>
              setMultipleSelected(selected as string[])
            }
            mode="multiple"
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.gray0,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Margins.base,
    alignItems: "center",
  },
  section: {
    width: "100%",
    marginVertical: Spacings.lg,
    alignItems: "center",
  },
  pickerRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: Spacings.xl,
  },
  pickerColumn: {
    alignItems: "center",
  },
  label: {
    textAlign: "center",
  },
});
