import { Animated, StyleSheet, View, ViewStyle } from "react-native";
import React, { useEffect, useRef } from "react";

import { Colors } from "@/constants/theme";

interface LoadingSpinnerProps {
  size?: number;
  dotSize?: number;
  dotColor?: string;
  duration?: number;
  style?: ViewStyle;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 80,
  dotSize = 12,
  dotColor = Colors.primary,
  duration = 1500,
  style,
}) => {
  const dot1Anim = useRef(new Animated.Value(0)).current;
  const dot2Anim = useRef(new Animated.Value(0)).current;
  const dot3Anim = useRef(new Animated.Value(0)).current;
  const dot4Anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const createAnimation = (animValue: Animated.Value, delay: number) => {
      return Animated.sequence([
        Animated.delay(delay),
        Animated.loop(
          Animated.sequence([
            Animated.timing(animValue, {
              toValue: 1,
              duration: duration / 2,
              useNativeDriver: true,
            }),
            Animated.timing(animValue, {
              toValue: 0,
              duration: duration / 2,
              useNativeDriver: true,
            }),
          ])
        ),
      ]);
    };

    const anim1 = createAnimation(dot1Anim, 0);
    const anim2 = createAnimation(dot2Anim, duration / 4);
    const anim3 = createAnimation(dot3Anim, duration / 2);
    const anim4 = createAnimation(dot4Anim, (3 * duration) / 4);

    anim1.start();
    anim2.start();
    anim3.start();
    anim4.start();

    return () => {
      anim1.stop();
      anim2.stop();
      anim3.stop();
      anim4.stop();
    };
  }, [duration, dot1Anim, dot2Anim, dot3Anim, dot4Anim]);

  const createDotStyle = (animValue: Animated.Value, angle: number) => {
    const scale = animValue.interpolate({
      inputRange: [0, 1],
      outputRange: [1, 1.8],
    });

    const translateX = animValue.interpolate({
      inputRange: [0, 1],
      outputRange: [0, Math.cos(angle) * (size / 4)],
    });

    const translateY = animValue.interpolate({
      inputRange: [0, 1],
      outputRange: [0, Math.sin(angle) * (size / 4)],
    });

    return {
      transform: [{ translateX }, { translateY }, { scale }],
    };
  };

  return (
    <View style={[styles.container, { width: size, height: size }, style]}>
      <View style={styles.dotsContainer}>
        <Animated.View
          style={[
            styles.dot,
            {
              width: dotSize,
              height: dotSize,
              borderRadius: dotSize / 2,
              backgroundColor: dotColor,
            },
            createDotStyle(dot1Anim, 0),
          ]}
        />
        <Animated.View
          style={[
            styles.dot,
            {
              width: dotSize,
              height: dotSize,
              borderRadius: dotSize / 2,
              backgroundColor: dotColor,
            },
            createDotStyle(dot2Anim, Math.PI / 2),
          ]}
        />
        <Animated.View
          style={[
            styles.dot,
            {
              width: dotSize,
              height: dotSize,
              borderRadius: dotSize / 2,
              backgroundColor: dotColor,
            },
            createDotStyle(dot3Anim, Math.PI),
          ]}
        />
        <Animated.View
          style={[
            styles.dot,
            {
              width: dotSize,
              height: dotSize,
              borderRadius: dotSize / 2,
              backgroundColor: dotColor,
            },
            createDotStyle(dot4Anim, (3 * Math.PI) / 2),
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  dotsContainer: {
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },
  dot: {
    position: "absolute",
  },
});
