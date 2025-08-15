import PassPin from "@/components/auth/PassPin";
import ScreenWrapper from "@/components/General/ScreenWrapper";
import GoBack from "@/components/General/ui/GoBack";
import { lightTheme } from "@/constants/Colors";
import { vh, vw } from "@/helpers/responsivesizes";
import React from "react";
import { StyleSheet, View } from "react-native";

const signin_auth = () => {
    
  return (
    <ScreenWrapper style={styles.container}>
      <View style={styles.top}>
        <GoBack />
      </View>

      <PassPin />
    </ScreenWrapper>
  );
};

export default signin_auth;

const styles = StyleSheet.create({
  container: {
    backgroundColor: lightTheme.white,
    paddingHorizontal: vw(3),
  },
  top: {
    marginTop: vh(1.5),
    flexDirection: "row",
    gap: vw(3),
    alignItems: "center",
  },
});
