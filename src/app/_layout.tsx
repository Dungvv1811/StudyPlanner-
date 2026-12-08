
import {
  DarkTheme,
  DefaultTheme,
  Stack,
  ThemeProvider,
} from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useColorScheme } from "react-native";

import { AnimatedSplashOverlay } from "@/assets/components/animated-icon";
import { TaskProvider } from "@/context/TaskContext";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider
      value={colorScheme === "dark" ? DarkTheme : DefaultTheme}
    >
      <TaskProvider>
        <AnimatedSplashOverlay />

        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="add-task" />
          <Stack.Screen name="explore" />
          <Stack.Screen name="edit-task" />
          <Stack.Screen name="completed" />
        </Stack>
      </TaskProvider>
    </ThemeProvider>
  );
}
