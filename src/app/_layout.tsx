import { DefaultTheme, Stack, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";

import { AnimatedSplashOverlay } from "@/assets/components/animated-icon";
import { TaskProvider } from "@/context/TaskContext";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <ThemeProvider value={DefaultTheme}>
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
