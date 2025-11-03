import {
  Animated,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import {
  Animations,
  Borders,
  Colors,
  Paddings,
  Spacings,
  Texts,
} from "@/constants/theme";
import React, { useEffect, useRef } from "react";

export type ButtonMode = "primary" | "secondary";

export interface ButtonProps {
  onPress: () => void;
  mode?: ButtonMode;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  text?: string;
  width?: number | string;
  height?: number;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const LoadingDots: React.FC = () => {
  const dot1Scale = useRef(new Animated.Value(1)).current;
  const dot2Scale = useRef(new Animated.Value(1)).current;
  const dot3Scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const growDuration = 250;
    const shrinkDuration = 250;
    const delayBetweenDots = 250;
    const totalCycleDuration = delayBetweenDots * 4;

    const createDotAnimation = (dotAnim: Animated.Value, dotIndex: number) => {
      const startDelay = dotIndex * delayBetweenDots;
      const endDelay =
        totalCycleDuration - startDelay - growDuration - shrinkDuration;

      return Animated.loop(
        Animated.sequence([
          Animated.delay(startDelay),
          Animated.timing(dotAnim, {
            toValue: 1.5,
            duration: growDuration,
            useNativeDriver: true,
          }),
          Animated.timing(dotAnim, {
            toValue: 1,
            duration: shrinkDuration,
            useNativeDriver: true,
          }),
          Animated.delay(endDelay),
        ])
      );
    };

    const animation = Animated.parallel([
      createDotAnimation(dot1Scale, 0),
      createDotAnimation(dot2Scale, 1),
      createDotAnimation(dot3Scale, 2),
    ]);

    animation.start();

    return () => animation.stop();
  }, [dot1Scale, dot2Scale, dot3Scale]);

  return (
    <View style={styles.loadingContainer}>
      <Animated.View
        style={[styles.dot, { transform: [{ scale: dot1Scale }] }]}
      />
      <Animated.View
        style={[styles.dot, { transform: [{ scale: dot2Scale }] }]}
      />
      <Animated.View
        style={[styles.dot, { transform: [{ scale: dot3Scale }] }]}
      />
    </View>
  );
};

export const Button: React.FC<ButtonProps> = ({
  onPress,
  mode = "primary",
  disabled = false,
  loading = false,
  icon,
  text,
  width,
  height = 60,
  style,
  textStyle,
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    if (loading) return;
    Animated.spring(scaleAnim, {
      toValue: Animations.scale.sm,
      useNativeDriver: true,
      tension: Animations.tension.base,
      friction: Animations.friction.base,
    }).start();
  };

  const handlePressOut = () => {
    if (loading) return;
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      tension: Animations.tension.base,
      friction: Animations.friction.base,
    }).start();
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      style={[
        styles.button,
        mode === "primary" ? styles.primary : styles.secondary,
        (disabled || loading) && styles.disabled,
        width !== undefined && { width: width as number },
        { height },
        style,
        { transform: [{ scale: scaleAnim }] },
      ]}
      activeOpacity={1}
    >
      {loading ? (
        <LoadingDots />
      ) : (
        <>
          {icon && <View style={styles.iconContainer}>{icon}</View>}
          {text && (
            <Text
              style={[
                styles.text,
                mode === "primary" ? styles.primaryText : styles.secondaryText,
                disabled && styles.disabledText,
                textStyle,
              ]}
            >
              {text}
            </Text>
          )}
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: "100%",
    borderRadius: Borders.radius.md,
    paddingVertical: Paddings.md,
    paddingHorizontal: Paddings.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  primary: {
    backgroundColor: Colors.primary,
  },
  secondary: {
    backgroundColor: Colors.secondary,
    borderWidth: Borders.thickness.base,
    borderColor: Colors.gray900,
  },
  disabled: {
    backgroundColor: Colors.gray200,
    borderColor: Colors.gray200,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  iconContainer: {
    marginRight: Spacings.sm,
  },
  text: {
    fontSize: Texts.fontSize.base,
    fontWeight: Texts.fontWeight.semibold,
  },
  primaryText: {
    color: Colors.secondary,
  },
  secondaryText: {
    color: Colors.gray900,
  },
  disabledText: {
    color: Colors.gray500,
  },
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.gray500,
  },
});
