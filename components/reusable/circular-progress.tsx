import React, { useEffect } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  Easing,
} from 'react-native-reanimated';

interface CircularProgressProps {
  percentage: number;
  diameter?: number;
  thickness?: number;
  backgroundColor?: string;
  progressColor?: string;
  children?: React.ReactNode;
  style?: ViewStyle;
  duration?: number;
}

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export const CircularProgress: React.FC<CircularProgressProps> = ({
  percentage,
  diameter = 300,
  thickness = 20,
  backgroundColor = '#E5E5E7',
  progressColor = '#000000',
  children,
  style,
  duration = 1000,
}) => {
  // Clamp percentage between 0 and 100
  const clampedPercentage = Math.min(Math.max(percentage, 0), 100);

  // Calculate dimensions
  const radius = (diameter - thickness) / 2;
  const circumference = 2 * Math.PI * radius;

  // Center position
  const center = diameter / 2;

  // Animated value for progress
  const progress = useSharedValue(0);

  // Animate progress on mount or when percentage changes
  useEffect(() => {
    progress.value = withTiming(clampedPercentage, {
      duration,
      easing: Easing.out(Easing.cubic),
    });
  }, [clampedPercentage, duration]);

  // Animated props for the progress circle
  const animatedProps = useAnimatedProps(() => {
    const strokeDashoffset = circumference - (circumference * progress.value) / 100;
    return {
      strokeDashoffset,
    };
  });

  return (
    <View style={[styles.container, { width: diameter, height: diameter }, style]}>
      <Svg width={diameter} height={diameter} style={styles.svg}>
        {/* Background circle */}
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={backgroundColor}
          strokeWidth={thickness}
          fill="transparent"
          strokeLinecap="round"
        />

        {/* Progress circle */}
        <AnimatedCircle
          cx={center}
          cy={center}
          r={radius}
          stroke={progressColor}
          strokeWidth={thickness}
          fill="transparent"
          strokeDasharray={circumference}
          strokeLinecap="round"
          transform={`rotate(-90 ${center} ${center})`}
          animatedProps={animatedProps}
        />
      </Svg>

      {/* Children container */}
      {children && (
        <View style={styles.childrenContainer}>
          {children}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  svg: {
    position: 'absolute',
  },
  childrenContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
