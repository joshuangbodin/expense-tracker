import { lightTheme } from "@/constants/Colors";
import { vh } from "@/helpers/responsivesizes";
import { AntDesign, FontAwesome5 } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

const _layout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarInactiveTintColor: lightTheme.gray2,
        tabBarActiveTintColor: lightTheme.primary,
        tabBarStyle: {
          paddingBottom: vh(3),
          borderWidth: 0,
          height: vh(10),
          backgroundColor: lightTheme.white,
          shadowColor: lightTheme.gray2,
          shadowOffset: {
            width: 0,
            height: 2,
          },
          shadowRadius: 10,
          elevation: 10,
        },
      }}
    >
      <Tabs.Screen
        options={{
          tabBarIcon: ({ color, focused }) => (
            <View style={styles.tabIcon}>
              <AntDesign color={color} size={vh(4)} name="home" />
              <View
                style={[
                  styles.Active,
                  { backgroundColor: focused ? color : "transparent" },
                ]}
              />
            </View>
          ),
          title: "",
        }}
        name="home"
      />

      <Tabs.Screen
        options={{
          tabBarIcon: ({ color, focused }) => (
            <View style={styles.tabIcon}>
              <AntDesign color={color} size={vh(4)} name="barschart" />
              <View
                style={[
                  styles.Active,
                  { backgroundColor: focused ? color : "transparent" },
                ]}
              />
            </View>
          ),
          title: "",
        }}
        name="analytics"
      />

      <Tabs.Screen
        options={{
          tabBarIcon: ({ color, focused }) => (
            <View style={styles.tabIcon}>
              <AntDesign color={color} size={vh(4)} name="creditcard" />
              <View
                style={[
                  styles.Active,
                  { backgroundColor: focused ? color : "transparent" },
                ]}
              />
            </View>
          ),
          title: "",
        }}
        name="card"
      />

      <Tabs.Screen
        options={{
          tabBarIcon: ({ color, focused }) => (
            <View style={styles.tabIcon}>
              <FontAwesome5 color={color} size={vh(4)} name="user-circle" />
              <View
                style={[
                  styles.Active,
                  { backgroundColor: focused ? color : "transparent" },
                ]}
              />
            </View>
          ),
          title: "",
        }}
        name="profile"
      />
    </Tabs>
  );
};

export default _layout;

const styles = StyleSheet.create({
  tabIcon: {
    alignItems: "center",
  },
  Active: {
    width: vh(1),
    height: vh(1),
    borderRadius: vh(2),
    marginTop: vh(0.5),
  },
});
