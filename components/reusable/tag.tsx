import {
  Animated,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from "react-native";
import { Borders, Colors, Spacings, Texts } from "@/constants/theme";
import React, { useEffect, useRef } from "react";

interface TagProps {
  children?: React.ReactNode;
  selected?: boolean;
  onPress?: () => void;
  color?: string;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  minWidth?: number;
  loading?: boolean;
}

export const Tag: React.FC<TagProps> = ({
  children,
  selected = false,
  onPress,
  color = Colors.primary,
  disabled = false,
  style,
  textStyle,
  minWidth = 20,
  loading = false,
}) => {
  const opacity = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    if (loading) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(opacity, {
            toValue: 0.2,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0.4,
            duration: 800,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      Animated.timing(opacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [loading, opacity]);

  const getColors = () => {
    return selected
      ? {
          background: color,
          text: Colors.secondary,
          border: color,
        }
      : {
          background: Colors.secondary,
          text: color,
          border: color,
        };
  };

  const colors = getColors();

  return (
    <Animated.View style={loading ? { opacity } : undefined}>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPress}
        disabled={disabled || !onPress || loading}
        style={[
          styles.container,
          {
            backgroundColor: colors.background,
            borderColor: colors.border,
            opacity: disabled ? 0.5 : 1,
            minWidth,
          },
          style,
        ]}
      >
        <Text
          style={[
            styles.text,
            {
              color: colors.text,
            },
            textStyle,
          ]}
        >
          {children}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacings.md,
    paddingVertical: Spacings.xs,
    borderRadius: Borders.radius.xl,
    borderWidth: Borders.thickness.base,
    justifyContent: "center",
    alignItems: "center",
    minWidth: 30,
  },
  text: {
    fontSize: Texts.fontSize.sm,
    fontWeight: Texts.fontWeight.medium,
  },
});
