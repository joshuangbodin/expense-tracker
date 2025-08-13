import { lightTheme } from "@/constants/Colors";
import { vw } from "@/helpers/responsivesizes";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const card = () => {
  return (
    <View>
      <Text>card</Text>
    </View>
  );
};

export default card;

const styles = StyleSheet.create({
  container: {
    backgroundColor: lightTheme.white,
    paddingHorizontal: vw(3),
  },
});
