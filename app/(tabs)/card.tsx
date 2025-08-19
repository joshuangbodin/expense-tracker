import ScreenWrapper from "@/components/General/ScreenWrapper";
import CustomText from "@/components/General/ui/CustomText";
import { lightTheme } from "@/constants/Colors";
import { vh, vw } from "@/helpers/responsivesizes";
import React from "react";
import { Image, StyleSheet, View } from "react-native";

const card = () => {
  return (
    <ScreenWrapper style={styles.container}>
      <View style={styles.top}>
        <CustomText style={{ fontWeight: "500" }} size={vh(3)}>
          Cards
        </CustomText>
      </View>
      <View
        style={{
          height: "100%",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CustomText color={lightTheme.primary} style={{fontWeight:"500"}} size={vh(4)}>Link your Bank Cards </CustomText>
        <Image resizeMode="contain" source={require('@/assets/images/card/comingSoon.svg')} style={styles.image}  />
        <CustomText color={lightTheme.Secondary} style={{fontWeight:"500"}} size={vh(3)}>Coming Soon!</CustomText>
      </View>
    </ScreenWrapper>
  );
};

export default card;

const styles = StyleSheet.create({
  container: {
    backgroundColor: lightTheme.white,
    paddingHorizontal: vw(3),
  },
  top: { marginVertical: vh(1) },
  image: {
    width:"100%",
    height: vh(50)
  }
});
