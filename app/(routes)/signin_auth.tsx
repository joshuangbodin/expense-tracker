import PassPin from "@/components/auth/PassPin";
import ScreenWrapper from "@/components/General/ScreenWrapper";
import GoBack from "@/components/General/ui/GoBack";
import { lightTheme } from "@/constants/Colors";
import { vh, vw } from "@/helpers/responsivesizes";
import { router } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";

const signin_auth = () => {
  const [pin, setPin] = useState("");

  const SaveFirstPin = (value: string) => {
    setPin(value);
    value = ""
  };

  const ConfirmFirstPin = (value: string) => {
    if (pin == value) {
      router.push("/(tabs)/home")
    }
  };

  return (
    <ScreenWrapper style={styles.container}>
      <View style={styles.top}>
        <GoBack />
      </View>

      {!pin ? (
        <PassPin
          HandleSubmit={SaveFirstPin}
          prompt="Please Enter Your 4-digit Pin"
        />
      ) : (
        <PassPin
          HandleSubmit={ConfirmFirstPin}
          prompt="Please Confirm Your 4-digit Pin"
        />
      )}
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
