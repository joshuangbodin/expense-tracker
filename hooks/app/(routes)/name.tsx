import ScreenWrapper from "@/components/General/ScreenWrapper";
import CustomButton from "@/components/General/ui/CustomButton";
import CustomText from "@/components/General/ui/CustomText";
import GoBack from "@/components/General/ui/GoBack";
import { lightTheme } from "@/constants/Colors";
import { vh, vw } from "@/helpers/responsivesizes";
import { router } from "expo-router";
import React from "react";
import {
  KeyboardAvoidingView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";

const name = () => {
  return (
    <ScreenWrapper style={styles.container}>
      <View style={styles.top}>
        <GoBack />
      </View>

      <KeyboardAvoidingView behavior="position" style={styles.form}>
        <CustomText
          style={{ fontWeight: "500" }}
          color={lightTheme.primary}
          size={vh(4)}
        >
          Please Tell
        </CustomText>
        <CustomText
          style={{ fontWeight: "500" }}
          color={lightTheme.primary}
          size={vh(4)}
        >
          Us Your Name
        </CustomText>

        <TextInput
          style={styles.input}
          placeholderTextColor={lightTheme.gray3}
          placeholder="e.g John"
        />
        <CustomButton onPress={() => router.push("home")} text="Save" />
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
};

export default name;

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

  input: {
    width: "100%",
    height: vh(8.3),
    backgroundColor: lightTheme.gray1,
    borderColor: lightTheme.gray2,
    borderWidth: 1,
    borderRadius: vh(2),
    marginVertical: vh(2),
    paddingHorizontal: 20,
    fontSize: vh(1.8),
  },

  form: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
  },
});
