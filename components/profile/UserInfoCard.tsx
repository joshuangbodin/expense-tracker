import { lightTheme } from "@/constants/Colors";
import { vh, vw } from "@/helpers/responsivesizes";
import React from "react";
import { StyleSheet, View } from "react-native";
import Avatar from "../General/Avatar/Avatar";
import CustomButton from "../General/ui/CustomButton";
import CustomText from "../General/ui/CustomText";
import { user } from "@/types/app";

interface props{
  user : user | any
}

const UserInfoCard = ({user}: props) => {
  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Avatar size={vh(8)} />
        <View style={styles.text}>
          <CustomText style={{ fontWeight: "500" }} size={vh(2.8)}>
            {user.name ? user.name : "User"}
          </CustomText>
          <CustomText color={lightTheme.gray3} size={vh(2)}>
            level 1
          </CustomText>
        </View>
      </View>

      <View style={styles.buttonscontainer}>
        <CustomButton
          textColor={lightTheme.Black}
          text="Edit"
          style={[styles.buttons, { backgroundColor: lightTheme.gray2 }]}
        />
        <CustomButton text="Clear Info" style={styles.buttons} />
      </View>
    </View>
  );
};

export default UserInfoCard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: lightTheme.gray1,
    padding: vw(4),
    borderRadius: vw(4),
    marginVertical: vh(2),
  },

  info: {
    flexDirection: "row",
    gap: vw(3),
  },
  text: {
    height: "100%",
    justifyContent: "center",
    gap: vh(0.5),
    paddingLeft: vw(2),
  },
  buttonscontainer: {
    marginTop: vh(2),
    flexDirection: "row",
    justifyContent: "space-between",
  },
  buttons: {
    width: vw(41),
    height: vh(6),
  },
});
