import { StyleSheet } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { lightTheme } from "@/constants/Colors";
import { vw } from "@/helpers/responsivesizes";

interface props {
  children?: React.ReactNode;
  style?: any;
}

const ScreenWrapper = ({ children, style }: props) => {
  return (
    <SafeAreaView style={[styles.container, style]}>{children}</SafeAreaView>
  );
};

export default ScreenWrapper;

const styles = StyleSheet.create({
  container: {
      flex:1,
      position: "relative",
      backgroundColor: lightTheme.white,
      paddingHorizontal: vw(3),
    }
});
