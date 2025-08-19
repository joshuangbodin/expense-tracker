import { AuthContext, contextType } from "@/app_storage/App State/AuthProvider";
import ScreenWrapper from "@/components/General/ScreenWrapper";
import CustomText from "@/components/General/ui/CustomText";
import UserInfoCard from "@/components/profile/UserInfoCard";
import { lightTheme } from "@/constants/Colors";
import { vh, vw } from "@/helpers/responsivesizes";
import React, { useContext } from "react";
import { ScrollView, StyleSheet, View } from "react-native";

const profile = () => {
  const { user } = useContext<contextType | any>(AuthContext);
  return (
    <ScreenWrapper style={styles.container}>
      <View style={styles.top}>
        <CustomText style={{ fontWeight: "500" }} size={vh(3)}>
          Profile
        </CustomText>
      </View>

      {/* User Infomation Card */}
      <UserInfoCard user={user} />

      {/* Settings */}
      <CustomText
        style={{ fontWeight: "500" }}
        color={lightTheme.gray3}
        size={vh(2.2)}
      >
        App Options
      </CustomText>
      <ScrollView></ScrollView>
    </ScreenWrapper>
  );
};

export default profile;

const styles = StyleSheet.create({
  container: {
    backgroundColor: lightTheme.white,
    paddingHorizontal: vw(3),
  },
  top: { marginVertical: vh(1) },
});
