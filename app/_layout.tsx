import AuthProvider from "@/app_storage/App State/AuthProvider";
import ThemeProvider from "@/app_storage/App State/Theme";
import TransactionsProvider from "@/app_storage/App State/TransactionsProvider";
import { Stack } from "expo-router";
import React from "react";

const _layout = () => {
  return (
    <AuthProvider>
      <TransactionsProvider>
        <ThemeProvider>
        <Stack
          screenOptions={{
            headerShown: false,
            statusBarStyle: "auto",
            animation: "fade",
          }}
        >
          <Stack.Screen
            options={{
              statusBarHidden: true,
            }}
            name="index"
          ></Stack.Screen>
          <Stack.Screen name="(routes)/onboarding"></Stack.Screen>
          <Stack.Screen name="(routes)/signin"></Stack.Screen>
          <Stack.Screen name="(tabs)"></Stack.Screen>
        </Stack>
        </ThemeProvider>
      </TransactionsProvider>
    </AuthProvider>
  );
};

export default _layout;
