import { lightTheme } from "@/constants/Colors";
import { vh } from "@/helpers/responsivesizes";
import { Feather } from "@expo/vector-icons";
import { ExternalPathString, RelativePathString, router } from "expo-router";
import React from "react";
import { Pressable, StyleSheet } from "react-native";

interface props {
  pathname?: RelativePathString | any;
}

const GoBack = ({ pathname }: props) => {
  return (
    <Pressable
      onPress={() => {
        pathname ? router.push(pathname) : router.back();
      }}
      style={styles.backbutton}
    >
      <Feather size={vh(4)} name="chevron-left" />
    </Pressable>
  );
};

export default GoBack;

const styles = StyleSheet.create({
  backbutton: {
    width: vh(5),
    height: vh(5),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: lightTheme.gray1,
    borderRadius: vh(1),
  },
});
