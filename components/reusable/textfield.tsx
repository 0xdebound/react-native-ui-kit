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

interface TextFieldProps extends Omit<TextInputProps, "multiline"> {
  label?: string;
  rightLabel?: string;
  error?: string;
  value: string;
  onChangeText: (text: string) => void;
  height?: number;
}

export const TextField: React.FC<TextFieldProps> = ({
  label,
  rightLabel,
  error,
  value,
  onChangeText,
  height = 120,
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
            { height },
            isFocused && styles.inputContainerFocused,
            hasError && styles.inputContainerError,
          ]}
        >
          <TextInput
            ref={inputRef}
            style={[styles.input, { height }]}
            value={value}
            onChangeText={onChangeText}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholderTextColor={Colors.gray400}
            selectionColor={Colors.primary}
            multiline
            textAlignVertical="top"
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
    marginBottom: Spacings.base,
    width: "100%",
  },
  labelContainer: {
    marginBottom: Spacings.sm,
  },
  label: {
    fontSize: Texts.fontSize.sm,
  },
  errorLabel: {
    // color: Colors.error,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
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
  input: {
    flex: 1,
    paddingHorizontal: Spacings.base,
    paddingVertical: Spacings.base,
    fontSize: Texts.fontSize.base,
    color: Colors.primary,
  },
  rightLabel: {
    paddingRight: Spacings.base,
    paddingTop: Spacings.base,
    fontSize: Texts.fontSize.sm,
  },
});
