import { AuthContext } from "@/app_storage/App State/AuthProvider";
import { authenticateUser } from "@/app_storage/user/user";
import PassPin from "@/components/auth/PassPin";
import ScreenWrapper from "@/components/General/ScreenWrapper";
import GoBack from "@/components/General/ui/GoBack";
import { lightTheme } from "@/constants/Colors";
import { vh, vw } from "@/helpers/responsivesizes";
import { router } from "expo-router";
import React, { useContext } from "react";
import { StyleSheet, View } from "react-native";

const signin_auth = () => {
  const { user } = useContext<any>(AuthContext);

  const Submit = async (value: string) => {
    const { success } = await authenticateUser(user.name, value);

    if (success) {
      router.push("/(tabs)/home");
    } else {
      console.log(user);
    }
  };

  return (
    <ScreenWrapper style={styles.container}>
      <View style={styles.top}>
        <GoBack />
      </View>

      <PassPin HandleSubmit={Submit} prompt="Please Enter Your 4-digit Pin" />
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
