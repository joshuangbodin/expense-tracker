import { lightTheme } from "@/constants/Colors";
import { vw } from "@/helpers/responsivesizes";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Profile = () => {
  return (
    <View>
      <Text>Profile</Text>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    backgroundColor: lightTheme.white,
    paddingHorizontal: vw(3),
  },
});
