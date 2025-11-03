import * as Haptics from "expo-haptics";

import { Pressable, StyleSheet, View } from "react-native";

import { CameraButton } from "./camera-button";
import { Ionicons } from "@expo/vector-icons";
import { Shadows } from "@/constants/theme";

type TabBarProps = {
  activeTab: string;
  onTabChange: (tab: string) => void;
};

export function CustomTabBar({ activeTab, onTabChange }: TabBarProps) {
  const handleTabPress = (tab: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onTabChange(tab);
  };

  return (
    <View style={styles.container}>
      <Pressable style={styles.tab} onPress={() => handleTabPress("home")}>
        <Ionicons
          name="home"
          size={24}
          color={activeTab === "home" ? "#000" : "#999"}
        />
      </Pressable>

      <Pressable style={styles.tab} onPress={() => handleTabPress("goals")}>
        <Ionicons
          name="flag"
          size={24}
          color={activeTab === "goals" ? "#000" : "#999"}
        />
      </Pressable>

      <Pressable style={styles.tab} onPress={() => handleTabPress("profile")}>
        <Ionicons
          name="person"
          size={24}
          color={activeTab === "profile" ? "#000" : "#999"}
        />
      </Pressable>
      <View style={styles.cameraContainer}>
        <CameraButton onPress={() => handleTabPress("camera")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#fff",
    paddingBottom: 15,
    paddingTop: 10,
    alignItems: "center",
    ...Shadows.sm,
  },
  tab: {
    flex: 1.1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
  },
  cameraContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
    marginRight: 20,
  },
});
