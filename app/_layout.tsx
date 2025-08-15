import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { ThemeProvider as NavThemeProvider } from "@react-navigation/native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "expo-dev-client";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { Text as RNText } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { createNotifications } from "react-native-notificated";
import "react-native-reanimated";
import AuthProvider, { useAuth } from "../context/AuthContext";
import "../global.css";
import {
  useColorScheme,
  useInitialAndroidBarSync,
} from "../lib/ui/useColorScheme";
import { NAV_THEME } from "../theme";

export { ErrorBoundary } from "expo-router";

const defaultFontFamily = { fontFamily: "Lexend-Regular" };
// @ts-ignore: monkey-patching Text render is a known workaround
const oldRender = RNText.render;
// @ts-ignore: monkey-patching Text render is a known workaround
RNText.render = function (...args: any[]) {
  const origin = oldRender.call(this, ...args);
  return React.cloneElement(origin, {
    style: [defaultFontFamily, origin.props.style],
  });
};

const Screens = () => {
  const { isLoggedIn } = useAuth();

  return (
    <Stack>
      <Stack.Protected guard={isLoggedIn}>
        <Stack.Screen name="(onboarding)" options={{ headerShown: false }} />

        {/* <Stack.Screen name="index" options={{ headerShown: false }} /> */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="(profile)" options={{ headerShown: false }} />
        <Stack.Screen name="index" />
        <Stack.Screen name="documents" />
        <Stack.Screen name="organizations" />
        <Stack.Screen name="records" />
        <Stack.Screen name="privacy-security" />
        <Stack.Screen name="timesheet" />
        <Stack.Screen name="earnings" />
      </Stack.Protected>
      <Stack.Protected guard={!isLoggedIn}>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        {/* <Stack.Screen name="index" options={{ headerShown: false }} /> */}
      </Stack.Protected>

      <Stack.Screen name="+not-found" />
    </Stack>
  );
};

const { NotificationsProvider } = createNotifications();

export default function RootLayout() {
  useInitialAndroidBarSync();
  const { colorScheme, isDarkColorScheme } = useColorScheme();

  const [loaded] = useFonts({
    "Lexend-Thin": require("../assets/fonts/Lexend-Thin.ttf"),
    "Lexend-ExtraLight": require("../assets/fonts/Lexend-ExtraLight.ttf"),
    "Lexend-Light": require("../assets/fonts/Lexend-Light.ttf"),
    "Lexend-Regular": require("../assets/fonts/Lexend-Regular.ttf"),
    "Lexend-Medium": require("../assets/fonts/Lexend-Medium.ttf"),
    "Lexend-SemiBold": require("../assets/fonts/Lexend-SemiBold.ttf"),
    "Lexend-Bold": require("../assets/fonts/Lexend-Bold.ttf"),
    "Lexend-ExtraBold": require("../assets/fonts/Lexend-ExtraBold.ttf"),
    "Lexend-Black": require("../assets/fonts/Lexend-Black.ttf"),
  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  const queryClient = new QueryClient();

  return (
    <>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <BottomSheetModalProvider>
          <NotificationsProvider>
            <StatusBar
              key={`root-status-bar-${isDarkColorScheme ? "light" : "dark"}`}
              style={isDarkColorScheme ? "light" : "dark"}
            />
            <NavThemeProvider value={NAV_THEME[colorScheme]}>
              <QueryClientProvider client={queryClient}>
                <AuthProvider>
                  <Screens />
                </AuthProvider>
              </QueryClientProvider>
            </NavThemeProvider>
          </NotificationsProvider>
        </BottomSheetModalProvider>
      </GestureHandlerRootView>
    </>
  );
}
