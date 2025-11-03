import { Borders, Colors, Spacings, Texts } from "@/constants/theme";
import React, { useRef, useState } from "react";
import {
  StyleSheet,
  TextInput,
  TextInputProps,
  TouchableWithoutFeedback,
  View,
} from "react-native";

import { Text } from "./text";

interface InputProps extends TextInputProps {
  label?: string;
  rightLabel?: string;
  error?: string;
  value: string;
  onChangeText: (text: string) => void;
  leftIcon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  rightLabel,
  error,
  value,
  onChangeText,
  leftIcon,
  ...textInputProps
}) => {
  const inputRef = useRef<TextInput>(null);
  const [isFocused, setIsFocused] = useState(false);

  const handleInputPress = () => {
    inputRef.current?.focus();
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  const displayText = error || label;
  const hasError = !!error;

  return (
    <View style={styles.container}>
      {displayText && (
        <View style={styles.labelContainer}>
          <Text
            size={2}
            lightness={3}
            style={[styles.label, hasError && styles.errorLabel]}
          >
            {displayText}
          </Text>
        </View>
      )}
      <TouchableWithoutFeedback onPress={handleInputPress}>
        <View
          style={[
            styles.inputContainer,
            isFocused && styles.inputContainerFocused,
            hasError && styles.inputContainerError,
          ]}
        >
          {leftIcon && <View style={styles.leftIconContainer}>{leftIcon}</View>}
          <TextInput
            ref={inputRef}
            style={styles.input}
            value={value}
            onChangeText={onChangeText}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholderTextColor={Colors.gray400}
            selectionColor={Colors.primary}
            {...textInputProps}
          />
          {rightLabel && (
            <Text size={2} lightness={3} style={styles.rightLabel}>
              {rightLabel}
            </Text>
          )}
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacings.sm,
    width: "100%",
  },
  labelContainer: {
    marginBottom: Spacings.xs,
  },
  label: {
    fontSize: Texts.fontSize.sm,
  },
  errorLabel: {
    // color: Colors.error,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: Borders.thickness.lg,
    borderColor: Colors.gray50,
    borderRadius: Borders.radius.md,
    backgroundColor: Colors.gray50,
  },
  inputContainerFocused: {
    borderWidth: Borders.thickness.lg,
    borderColor: Colors.primary,
    backgroundColor: Colors.gray0,
  },
  inputContainerError: {
    // borderColor: Colors.error,
    borderColor: Colors.primary,
    backgroundColor: Colors.gray50,
  },
  leftIconContainer: {
    paddingLeft: Spacings.base,
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    flex: 1,
    height: 60,
    paddingHorizontal: Spacings.base,
    fontSize: Texts.fontSize.base,
    color: Colors.primary,
  },
  rightLabel: {
    paddingRight: Spacings.base,
    fontSize: Texts.fontSize.sm,
  },
});
