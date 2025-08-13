import Colors from "@/constants/Colors";
import { Stack } from "expo-router";
import React from "react";

const _layout = () => {
  return (
    <Colors>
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
    </Colors>
  );
};

export default _layout;
