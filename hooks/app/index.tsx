import { retrieveUserData } from "@/appStorage/user/user";
import ScreenWrapper from "@/components/General/ScreenWrapper";
import { lightTheme, ThemeContext } from "@/constants/Colors";
import { vh } from "@/helpers/responsivesizes";
import { router } from "expo-router";
import React, { useContext, useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
const Logo = require("@/assets/images/logo/logo.png");

const index = () => {
  const [user, setUser] = useState();
  const [Loading, setLoading] = useState(false);
  const { theme, toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    const checkUser = async function () {
      setLoading(true);
      const { success, data } = await retrieveUserData();

      if (success) {
        setUser(data);
        router.push("(tabs)/home");
      } else {
        router.push("(routes)/onboarding");
      }
      setLoading(false);
    };

    setTimeout(checkUser, 3000);
  }, []);

  return (
    <ScreenWrapper style={styles.container}>
      <Animated.Image entering={FadeIn} style={styles.image} source={Logo} />

      {Loading && (
        <ActivityIndicator
          color={lightTheme.white}
          style={{ marginTop: vh(5) }}
        />
      )}
    </ScreenWrapper>
  );
};

export default index;

const styles = StyleSheet.create({
  container: {
    backgroundColor: lightTheme.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: vh(7),
    height: vh(10),
  },
});
