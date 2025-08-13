import { lightTheme } from "@/constants/Colors";
import { vh, vw } from "@/helpers/responsivesizes";
import { router } from "expo-router";
import React from "react";
import { Image, Platform, StyleSheet, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import CustomButton from "../General/ui/CustomButton";
import CustomText from "../General/ui/CustomText";

const AuthImage = require("@/assets/images/Auth pages/auth1.png");

interface props {
  title?: string;
}

const Form = ({ title }: props) => {
  return (
    <Animated.View entering={FadeIn} style={styles.form}>
      <Image style={styles.image} source={AuthImage} />

      <CustomText style={styles.title} color={lightTheme.primary} size={vh(3)}>
        {title}
      </CustomText>

      {Platform.OS == "ios" ? (
        <CustomButton
          text={"Sign In with Apple"}
          textColor={lightTheme.primary}
          style={styles.Apple}
          onPress={() => router.push("home")}
        />
      ) : (
        <CustomButton
          text={"Sign In with Microsoft"}
          textColor={lightTheme.primary}
          style={styles.Apple}
          onPress={() => router.push("name")}
        />
      )}

      <View style={styles.line}></View>

      <CustomButton
        text="Sign In with Google"
        onPress={() => router.push("home")}
      />
    </Animated.View>
  );
};

export default Form;

const styles = StyleSheet.create({
  image: {
    width: vw(75),
    height: vw(80),
  },
  line: {
    width: "90%",
    marginVertical: vh(2.5),
    height: 1,
    backgroundColor: lightTheme.gray2,
  },
  form: {
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  Apple: {
    backgroundColor: lightTheme.Secondary,
  },

  title: {
    alignSelf: "flex-start",
    paddingBottom: vh(2),
    fontWeight: "500",
  },
});
