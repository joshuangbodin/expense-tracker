import AuthProvider from "@/app_storage/App State/AuthProvider";
import { Stack } from "expo-router";
import React, { useState } from "react";
interface props {
  message: string;
  status?: boolean;
}

const _layout = () => {
  const [toast, setToast] = useState<props>({ message: "", status: false });
  return (
    <AuthProvider>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="index"></Stack.Screen>
        <Stack.Screen name="(routes)/onboarding"></Stack.Screen>
        <Stack.Screen name="(routes)/signin"></Stack.Screen>
        <Stack.Screen name="(tabs)"></Stack.Screen>
      </Stack>
    </AuthProvider>
  );
};

export default _layout;
