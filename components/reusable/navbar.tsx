import { Colors, Spacings } from "@/constants/theme";
import { Platform, StyleSheet, View, ViewStyle } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

type NavBarProps = {
  left?: React.ReactNode;
  middle?: React.ReactNode;
  right?: React.ReactNode;
  style?: ViewStyle;
  transparent?: boolean;
};

export function NavBar({
  left,
  middle,
  right,
  style,
  transparent = false,
}: NavBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        // { paddingTop: insets.top },
        transparent && styles.transparent,
        style,
      ]}
    >
      <View style={styles.left}>{left}</View>
      <View style={styles.middle}>{middle}</View>
      <View style={styles.right}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacings.base,
    paddingVertical: Spacings.sm,
    backgroundColor: Colors.gray0,
    minHeight: Platform.select({
      ios: 44,
      android: 56,
      default: 44,
    }),
  },
  transparent: {
    backgroundColor: "transparent",
  },
  left: {
    flex: 1,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  middle: {
    flex: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  right: {
    flex: 1,
    alignItems: "flex-end",
    justifyContent: "center",
  },
});
