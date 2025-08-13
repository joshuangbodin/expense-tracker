import { Pressable, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import AutoText from "./AutoText";
import { AntDesign, Feather, FontAwesome6 } from "@expo/vector-icons";
import { vh, vw } from "@/helpers/responsivesizes";

interface props {
  amount: number;
}
const AmountDisplay = () => {
  const [isHidden, setIsHidden] = useState(false);
  return (
    <View style={styles.container}>
      <AutoText isHidden={isHidden} amount={45.89} />
      <Pressable onPress={() => setIsHidden(!isHidden)}>
        <FontAwesome6 size={vh(3.5)} name={isHidden ? "eye-slash":"eye"}/>
      </Pressable>
    </View>
  );
};

export default AmountDisplay;

const styles = StyleSheet.create({
    container:{
        flexDirection:"row",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        paddingHorizontal: vw(1.5)
    }
});
