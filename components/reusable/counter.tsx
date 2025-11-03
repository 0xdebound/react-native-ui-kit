import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";

import { Colors } from "@/constants/theme";

interface CounterProps {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  width?: number;
  style?: ViewStyle;
  buttonStyle?: ViewStyle;
  valueStyle?: TextStyle;
  borderColor?: string;
  textColor?: string;
  buttonColor?: string;
}

export const Counter: React.FC<CounterProps> = ({
  value,
  onValueChange,
  min = 0,
  max = Infinity,
  step = 1,
  disabled = false,
  width = 120,
  style,
  buttonStyle,
  valueStyle,
  borderColor = Colors.gray200,
  textColor = Colors.primary,
  buttonColor = Colors.primary,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState(value.toString());
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    if (!isEditing) {
      setInputValue(value.toString());
    }
  }, [value, isEditing]);

  const handleIncrement = () => {
    if (disabled) return;
    const newValue = Math.min(value + step, max);
    onValueChange(newValue);
  };

  const handleDecrement = () => {
    if (disabled) return;
    const newValue = Math.max(value - step, min);
    onValueChange(newValue);
  };

  const handleValuePress = () => {
    if (disabled) return;
    setIsEditing(true);
    setInputValue(value.toString());
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  };

  const handleInputChange = (text: string) => {
    // Only allow numbers
    const numericText = text.replace(/[^0-9]/g, "");
    setInputValue(numericText);
  };

  const handleInputBlur = () => {
    setIsEditing(false);
    const numericValue = parseInt(inputValue, 10);

    if (isNaN(numericValue) || inputValue === "") {
      // If invalid, revert to current value
      setInputValue(value.toString());
      return;
    }

    // Clamp value between min and max
    const clampedValue = Math.min(Math.max(numericValue, min), max);
    onValueChange(clampedValue);
    setInputValue(clampedValue.toString());
  };

  const handleInputSubmit = () => {
    inputRef.current?.blur();
  };

  return (
    <View
      style={[
        styles.container,
        {
          width,
          borderColor,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      {/* Decrement button */}
      <TouchableOpacity
        onPress={handleDecrement}
        disabled={disabled || value <= min}
        style={[styles.button, buttonStyle]}
        activeOpacity={0.7}
      >
        <Text style={[styles.buttonText, { color: buttonColor }]}>−</Text>
      </TouchableOpacity>

      {/* Value display / input */}
      <View style={styles.valueContainer}>
        {isEditing ? (
          <TextInput
            ref={inputRef}
            value={inputValue}
            onChangeText={handleInputChange}
            onBlur={handleInputBlur}
            onSubmitEditing={handleInputSubmit}
            keyboardType="number-pad"
            returnKeyType="done"
            selectTextOnFocus
            style={[styles.value, { color: textColor }, valueStyle]}
          />
        ) : (
          <TouchableOpacity
            onPress={handleValuePress}
            disabled={disabled}
            style={styles.valueTouch}
            activeOpacity={0.7}
          >
            <Text
              style={[styles.value, { color: textColor }, valueStyle]}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {value}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Increment button */}
      <TouchableOpacity
        onPress={handleIncrement}
        disabled={disabled || value >= max}
        style={[styles.button, buttonStyle]}
        activeOpacity={0.7}
      >
        <Text style={[styles.buttonText, { color: buttonColor }]}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 40,
    borderRadius: 24,
    borderWidth: 1.5,
    backgroundColor: Colors.gray0,
    paddingHorizontal: 8,
  },
  button: {
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: "400",
  },
  valueContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 8,
    overflow: "hidden",
  },
  valueTouch: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  value: {
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
    width: "100%",
  },
});
