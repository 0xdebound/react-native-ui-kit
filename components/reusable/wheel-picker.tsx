import { Borders, Colors, Texts } from "@/constants/theme";
import { StyleSheet, View, ViewStyle } from "react-native";

import BaseWheelPicker from "@quidone/react-native-wheel-picker";
import React from "react";

export interface WheelPickerItem {
  value: string | number;
  label: string;
}

export interface WheelPickerProps {
  items: WheelPickerItem[];
  selectedValue?: string | number;
  onValueChange?: (value: string | number) => void;
  itemHeight?: number;
  visibleItemCount?: number;
  width?: number | string;
  style?: ViewStyle;
}

export const WheelPicker: React.FC<WheelPickerProps> = ({
  items,
  selectedValue,
  onValueChange,
  itemHeight = 40,
  visibleItemCount = 5,
  width = "100%",
  style,
}) => {
  // Transform items to the format expected by the library
  const data = items.map((item) => ({
    value: item.value,
    label: item.label,
  }));

  const handleValueChange = (event: {
    item: WheelPickerItem;
    index: number;
  }) => {
    if (onValueChange) {
      onValueChange(event.item.value);
    }
  };

  // Get the current value or default to first item
  const currentValue =
    selectedValue !== undefined ? selectedValue : items[0]?.value;

  return (
    <View
      style={[
        styles.wrapper,
        typeof width === "number" ? { width } : { width: width as any },
      ]}
    >
      <BaseWheelPicker
        data={data}
        value={currentValue}
        onValueChanged={handleValueChange}
        itemHeight={itemHeight}
        visibleItemCount={visibleItemCount}
        width={typeof width === "number" ? width : undefined}
        style={[styles.container, style]}
        itemTextStyle={styles.itemText}
        overlayItemStyle={styles.overlayItem}
        enableScrollByTapOnItem={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    overflow: "hidden",
  },
  container: {
    backgroundColor: Colors.gray0,
  },
  itemText: {
    fontSize: Texts.fontSize.md,
    fontWeight: Texts.fontWeight.medium,
    color: Colors.gray800,
  },
  overlayItem: {
    backgroundColor: Colors.gray800,
    borderRadius: Borders.radius.sm,
  },
});
