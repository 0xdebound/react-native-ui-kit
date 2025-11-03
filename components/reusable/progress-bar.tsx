import { StyleSheet, View, ViewStyle } from "react-native";

import { Colors } from "@/constants/theme";
import React, { useEffect } from "react";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from "react-native-reanimated";

interface ProgressBarProps {
  current: number;
  max: number;
  width?: number;
  height?: number;
  backgroundColor?: string;
  progressColor?: string;
  style?: ViewStyle;
  duration?: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  current,
  max,
  width = 180,
  height = 6,
  backgroundColor = Colors.gray50,
  progressColor = Colors.primary,
  style,
  duration = 1000,
}) => {
  // Calculate progress percentage, clamped between 0 and 100
  const progressPercentage = Math.min(Math.max((current / max) * 100, 0), 100);

  // Animated value for progress
  const progress = useSharedValue(0);

  // Animate progress on mount or when percentage changes
  useEffect(() => {
    progress.value = withTiming(progressPercentage, {
      duration,
      easing: Easing.out(Easing.cubic),
    });
  }, [progressPercentage, duration]);

  // Animated style for the progress bar
  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: `${progress.value}%`,
    };
  });

  return (
    <View
      style={[
        styles.container,
        {
          width,
          height,
          backgroundColor,
          borderRadius: height / 2,
        },
        style,
      ]}
    >
      <Animated.View
        style={[
          styles.progress,
          {
            height,
            backgroundColor: progressColor,
            borderRadius: height / 2,
          },
          animatedStyle,
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
    position: "relative",
  },
  progress: {
    position: "absolute",
    left: 0,
    top: 0,
  },
});
