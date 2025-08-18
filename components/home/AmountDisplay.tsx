import { lightTheme } from "@/constants/Colors";
import { formatCurrency } from "@/helpers/pricecustomization";
import { vh, vw } from "@/helpers/responsivesizes";
import { FontAwesome6 } from "@expo/vector-icons";
import React, { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import CustomText from "../General/ui/CustomText";
import AutoText from "./AutoText";

interface props {
  amount: number;
}
interface displayCardProps {
  amount: number;
  title: string;
  isHidden: boolean;
}
const AmountDisplay = () => {
  const [isHidden, setIsHidden] = useState(false);
  return (
    <View>
      <View style={styles.container}>
        <AutoText isHidden={isHidden} amount={450000000.89} />
        <Pressable onPress={() => setIsHidden(!isHidden)}>
          <FontAwesome6 size={vh(3.5)} name={isHidden ? "eye-slash" : "eye"} />
        </Pressable>
      </View>
      <View style={styles.incExp}>
        <DisplayCard title="Income" amount={1200000034} isHidden={isHidden} />
        <DisplayCard title="Expense" amount={2034} isHidden={isHidden} />
      </View>
    </View>
  );
};

export default AmountDisplay;

const DisplayCard = ({ title, amount, isHidden }: displayCardProps) => {
  return (
    <View style={{ width: vw(45) }}>
      <CustomText size={vh(2)} color={lightTheme.gray3}>
        {title}
      </CustomText>
      <CustomText style={{ fontWeight: "500" }} size={vh(2.6)}>
        {isHidden ? "******" : formatCurrency(amount, true)}
      </CustomText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    height: vh(10),
    paddingHorizontal: vw(1.5),
  },
  incExp: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
