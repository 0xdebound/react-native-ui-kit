import {
  Animated,
  TextProps as RNTextProps,
  StyleSheet,
  View,
} from "react-native";
import { Borders, Colors, Texts } from "@/constants/theme";
import React, { useEffect, useRef, useState } from "react";

type TextProps = RNTextProps & {
  boldness?: 1 | 2 | 3 | 4 | 5;
  size?: 1 | 2 | 3 | 4 | 5;
  lightness?: 1 | 2 | 3 | 4 | 5;
  children?: React.ReactNode;
  loading?: boolean;
  loadingLines?: number;
  loadingWidth?: number | string;
  underline?: boolean;
  italic?: boolean;
  strike?: boolean;
  color?: string;
  onPress?: () => void;
};

const FONT_WEIGHTS = {
  1: Texts.fontWeight.light,
  2: Texts.fontWeight.base,
  3: Texts.fontWeight.medium,
  4: Texts.fontWeight.semibold,
  5: Texts.fontWeight.bold,
};

const FONT_SIZES = {
  1: Texts.fontSize.xs,
  2: Texts.fontSize.sm,
  3: Texts.fontSize.base,
  4: Texts.fontSize.lg,
  5: Texts.fontSize.xl,
};

const COLORS = {
  1: Texts.color.lightest,
  2: Texts.color.lighter,
  3: Texts.color.light,
  4: Texts.color.dark,
  5: Texts.color.darkest,
};

export function Text({
  boldness = 3,
  size = 3,
  lightness = 5,
  style,
  children,
  loading = false,
  loadingLines = 1,
  loadingWidth = "60%",
  underline = false,
  italic = false,
  strike = false,
  color,
  onPress,
  ...props
}: TextProps) {
  const loadingOpacity = useRef(new Animated.Value(0.4)).current;
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    if (loading) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(loadingOpacity, {
            toValue: 0.2,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(loadingOpacity, {
            toValue: 0.4,
            duration: 800,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [loading, loadingOpacity]);

  const fontSize = FONT_SIZES[size];
  const lineHeight = fontSize * 1.3;

  if (loading) {
    return (
      <View>
        {Array.from({ length: loadingLines }).map((_, index) => {
          const width = index === loadingLines - 1 ? loadingWidth : "100%";
          return (
            <Animated.View
              key={index}
              style={[
                styles.skeleton,
                {
                  height: lineHeight,
                  width:
                    typeof width === "number"
                      ? width
                      : (width as `${number}%` | "100%"),
                  marginBottom: index < loadingLines - 1 ? 4 : 0,
                  opacity: loadingOpacity,
                },
              ]}
            />
          );
        })}
      </View>
    );
  }

  const getTextDecorationLine = () => {
    if (underline && strike) return "underline line-through" as const;
    if (underline) return "underline" as const;
    if (strike) return "line-through" as const;
    return "none" as const;
  };

  return (
    <Animated.Text
      style={[
        {
          fontWeight: FONT_WEIGHTS[boldness],
          fontSize: FONT_SIZES[size],
          color: color || COLORS[lightness],
          textDecorationLine: getTextDecorationLine(),
          fontStyle: italic ? ("italic" as const) : ("normal" as const),
          ...(onPress && {
            opacity: isPressed ? 0.5 : 1,
            backgroundColor: "transparent" as const,
          }),
        },
        style,
      ]}
      onPress={onPress}
      onPressIn={onPress ? () => setIsPressed(true) : undefined}
      onPressOut={onPress ? () => setIsPressed(false) : undefined}
      suppressHighlighting={onPress ? true : undefined}
      {...props}
    >
      {children}
    </Animated.Text>
  );
}

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: Colors.lightest,
    borderRadius: Borders.radius.sm,
  },
});
