import { DefaultTheme, ThemeProvider } from "@react-navigation/native";

import { Stack } from "expo-router";

export { useColorScheme } from "react-native";

export default function RootLayout() {
  return (
    <ThemeProvider value={DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
      </Stack>
    </ThemeProvider>
  );
}
