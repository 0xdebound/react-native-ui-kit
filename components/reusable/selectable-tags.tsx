import { Colors, Spacings } from "@/constants/theme";
import { StyleSheet, View, ViewStyle } from "react-native";

import React from "react";
import { Tag } from "./tag";

export interface TagItem {
  value: string;
  text: string;
  color?: string;
  disabled?: boolean;
}

interface SelectableTagsProps {
  tags: TagItem[];
  selectedValues: string | string[];
  onSelectionChange: (selected: string | string[]) => void;
  mode?: "single" | "multiple";
  color?: string;
  style?: ViewStyle;
  gap?: number;
  align?: "left" | "center" | "right";
}

export const SelectableTags: React.FC<SelectableTagsProps> = ({
  tags,
  selectedValues,
  onSelectionChange,
  mode = "single",
  color = Colors.primary,
  style,
  gap = Spacings.xs,
  align = "left",
}) => {
  const isSelected = (value: string): boolean => {
    if (mode === "single") {
      return selectedValues === value;
    }
    return Array.isArray(selectedValues) && selectedValues.includes(value);
  };

  const handlePress = (value: string) => {
    if (mode === "single") {
      // Single selection: set the selected value
      onSelectionChange(value);
    } else {
      // Multiple selection: toggle the value in the array
      const currentSelected = Array.isArray(selectedValues)
        ? selectedValues
        : [];

      if (currentSelected.includes(value)) {
        // Remove the value
        onSelectionChange(currentSelected.filter((v) => v !== value));
      } else {
        // Add the value
        onSelectionChange([...currentSelected, value]);
      }
    }
  };

  const getJustifyContent = () => {
    switch (align) {
      case "center":
        return "center";
      case "right":
        return "flex-end";
      default:
        return "flex-start";
    }
  };

  return (
    <View
      style={[
        styles.container,
        { gap, justifyContent: getJustifyContent() },
        style,
      ]}
    >
      {tags.map((tag) => (
        <Tag
          key={tag.value}
          selected={isSelected(tag.value)}
          onPress={() => handlePress(tag.value)}
          color={tag.color || color}
          disabled={tag.disabled}
        >
          {tag.text}
        </Tag>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
});
