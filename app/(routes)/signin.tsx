import Form from "@/components/forms/form";
import ScreenWrapper from "@/components/General/ScreenWrapper";
import CustomText from "@/components/General/ui/CustomText";
import GoBack from "@/components/General/ui/GoBack";
import { lightTheme } from "@/constants/Colors";
import { vh, vw } from "@/helpers/responsivesizes";
import React from "react";
import { StyleSheet, View } from "react-native";

const signin = () => {
  return (
    <ScreenWrapper style={styles.container}>
      <View style={styles.top}>
        <GoBack pathname="/(routes)/onboarding" />
        <CustomText
          style={{ fontWeight: "500" }}
          color={lightTheme.primary}
          size={vh(3)}
        >
          Sign In
        </CustomText>
      </View>
      <Form title={"Create New Account"} />
    </ScreenWrapper>
  );
};

export default signin;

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
