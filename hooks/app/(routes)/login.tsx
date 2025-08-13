import Form from "@/components/forms/form";
import ScreenWrapper from "@/components/General/ScreenWrapper";
import CustomText from "@/components/General/ui/CustomText";
import GoBack from "@/components/General/ui/GoBack";
import { lightTheme } from "@/constants/Colors";
import { vh, vw } from "@/helpers/responsivesizes";
import React from "react";
import { StyleSheet, View } from "react-native";

const login = () => {
  return (
    <ScreenWrapper style={styles.container}>
      <View style={styles.top}>
        <GoBack />
        <CustomText
          style={{ fontWeight: "500" }}
          color={lightTheme.primary}
          size={vh(3)}
        >
          Login
        </CustomText>
      </View>
      <Form title={"Welcome Back"} />
    </ScreenWrapper>
  );
};

export default login;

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
