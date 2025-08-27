import { AuthContext, contextType } from "@/app_storage/App State/AuthProvider";
import { getTheme, toggleTheme, useTheme } from "@/app_storage/App State/Theme";
import ScreenWrapper from "@/components/General/ScreenWrapper";
import CustomText from "@/components/General/ui/CustomText";
import UserInfoCard from "@/components/profile/UserInfoCard";
import { lightTheme } from "@/constants/Colors";
import { vh } from "@/helpers/responsivesizes";
import React, { useContext } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";

const profile = () => {
  const { user } = useContext<contextType | any>(AuthContext);
  const { setTheme } = useTheme();

  const ToggleTheme = async () => {
    await toggleTheme();
    const data = await getTheme();

    setTheme(data);
  };
  return (
    <ScreenWrapper>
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
      <ScrollView>
        <Pressable onPress={ToggleTheme}>
          <CustomText>Toggle Theme</CustomText>
        </Pressable>
      </ScrollView>
    </ScreenWrapper>
  );
};

export default profile;

const styles = StyleSheet.create({
  top: { marginVertical: vh(1) },
});
