import { SafeAreaView, StyleSheet, View } from "react-native";

import { CameraScreen } from "@/components/screens/camera-screen";
import { CustomTabBar } from "@/components/tabbar/custom-tab-bar";
import { GoalsScreen } from "@/components/screens/goals-screen";
import { HomeScreen } from "@/components/screens/home-screen";
import { ProfileScreen } from "@/components/screens/profile-screen";
import { ToastComponent } from "@/components/reusable/toast";
import { useState } from "react";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  const renderScreen = () => {
    switch (activeTab) {
      case "home":
        return <HomeScreen />;
      case "goals":
        return <GoalsScreen />;
      case "camera":
        return <CameraScreen />;
      case "profile":
        return <ProfileScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>{renderScreen()}</View>
      <CustomTabBar activeTab={activeTab} onTabChange={setActiveTab} />
      <ToastComponent
        defaultShowAccent={true}
        defaultShowCloseButton={false}
        defaultVisibilityTime={3000}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
  },
});
