import { ScrollView, StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/theme";

export function CameraScreen() {
  const colorEntries = Object.entries(Colors);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Colors from theme</Text>
      {colorEntries.map(([colorName, colorValue]) => (
        <View key={colorName} style={styles.colorRow}>
          <View style={[styles.colorSwatch, { backgroundColor: colorValue }]} />
          <View style={styles.colorInfo}>
            <Text style={styles.colorName}>{colorName}</Text>
            <Text style={styles.colorValue}>{colorValue}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#000000",
  },
  colorRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    padding: 12,
    backgroundColor: "#F5F5F5",
    borderRadius: 8,
  },
  colorSwatch: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 16,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  colorInfo: {
    flex: 1,
  },
  colorName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000000",
    marginBottom: 4,
  },
  colorValue: {
    fontSize: 14,
    color: "#666666",
    fontFamily: "monospace",
  },
});
