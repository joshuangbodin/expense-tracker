import { lightTheme } from "@/constants/Colors";
import { vh, vw } from "@/helpers/responsivesizes";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import CustomText from "../General/ui/CustomText";
const keypad_numbers = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

const PinDial = () => {
  return (
    <View style={styles.buttonContainer}>
      {keypad_numbers.map((item, index) => (
        <TouchableOpacity
          style={[styles.button, item == "0" && { width: vw(60) }]}
          key={index}
        >
        <CustomText color={lightTheme.gray3} size={vh(3)}>{item}</CustomText>
        </TouchableOpacity>
      ))}
      <TouchableOpacity style={[styles.button]}></TouchableOpacity>
    </View>
  );
};

export default PinDial;

const styles = StyleSheet.create({
  button: {
    width: vw(30),
    height: vh(8),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: lightTheme.gray1,
    
   
  },
  buttonContainer: {
    flexWrap: "wrap",
    flexDirection: "row",
    justifyContent: "center",
    paddingVertical: vh(3),
    gap: 4,
  },
});
