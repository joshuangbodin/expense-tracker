import { retrieveUserData } from "@/app_storage/user/user";
import Avatar from "@/components/General/Avatar/Avatar";
import ScreenWrapper from "@/components/General/ScreenWrapper";
import CustomButton from "@/components/General/ui/CustomButton";
import CustomText from "@/components/General/ui/CustomText";
import GoBack from "@/components/General/ui/GoBack";
import { lightTheme } from "@/constants/Colors";
import { vh, vw } from "@/helpers/responsivesizes";
import { user } from "@/types/app";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

const login = () => {
  const [user, setUser] = useState<user>({
    name: "John",
    pin: "",
    dateCreated: "",
    avatar: 0,
    appLock: "",
  });

  useEffect(() => {
    getUserAuth();
  }, []);

  const getUserAuth = async () => {
    const { success, data } = await retrieveUserData();

    if (success == false) {
      // router.push("/(routes)/signin")
    } else {
      setUser(data);
    }
  };
  return (
    <ScreenWrapper style={styles.container}>
      <View style={styles.top}>
        <GoBack />
      </View>
      <View style={styles.main}>
        <Avatar />

        <CustomButton
          onPress={() => router.push("/(tabs)/home")}
          text={`Continue As ${user.name}`}
        />
        <View style={styles.text}>
          <CustomText size={vh(2)} color={lightTheme.primary}>
            {`Forgot Pass-Pin?`}
          </CustomText>
          <Pressable>
            <CustomText
              size={vh(2)}
              style={{ fontWeight: "500" }}
              color={lightTheme.primary}
            >
              {`Reset`}
            </CustomText>
          </Pressable>
        </View>
      </View>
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
  main: {
    gap: vh(2.5),
    alignItems: "center",
    paddingHorizontal: vw(3),
    justifyContent: "center",
    height: "80%",
  },
  text: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    gap: vw(2),
  },
});
