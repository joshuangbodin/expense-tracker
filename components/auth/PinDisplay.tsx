import { lightTheme } from "@/constants/Colors";
import { vh, vw } from "@/helpers/responsivesizes";
import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import CustomText from "../General/ui/CustomText";

interface props {
  value: string;
}

interface PinDigitProps {
  digitValue: string;
}

const PinDisplay = ({ value }: props) => {
  return (
    <View>
      <FlatList
        contentContainerStyle={styles.container}
        data={new Array(4)}
        horizontal
        renderItem={({ index }) => <PinDigit digitValue={value[index]} />}
      />
    </View>
  );
};

export default PinDisplay;

const PinDigit = ({ digitValue }: PinDigitProps) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    
    if (digitValue) {
        setVisible(true)
        setTimeout(()=> setVisible(false) , 3000)
    }
   
  }, [digitValue]);
  return (
    <View
      style={[
        styles.pinDigit,
        !visible && digitValue && { backgroundColor: lightTheme.gray2 },
      ]}
    >
      <CustomText
        color={visible ? lightTheme.gray3 : lightTheme.gray2}
        size={vh(3)}
      >
        {digitValue && digitValue}
      </CustomText>
    </View>
  );
};

const styles = StyleSheet.create({
  pinDigit: {
    width: vw(12),
    height: vh(7),
    borderWidth: 1,
    borderRadius: vw(2.2),
    borderColor: lightTheme.gray3,
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    gap: vw(4),
    width: "100%",
    justifyContent: "center",
  },
});
