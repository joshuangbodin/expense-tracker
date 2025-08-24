import { lightTheme } from "@/constants/Colors";
import { formatCurrency } from "@/helpers/pricecustomization";
import { vh, vw } from "@/helpers/responsivesizes";
import { FontAwesome6 } from "@expo/vector-icons";
import React, { useContext, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import CustomText from "../General/ui/CustomText";
import AutoText from "./AutoText";
import { TransactionContext, TransactioncontextType } from "@/app_storage/App State/TransactionsProvider";
import { CalculateExpenseSummary } from "@/app_storage/transactions/ExpenseSummary";

interface props {
  amount: number;
}
interface displayCardProps {
  amount: number;
  title: string;
  isHidden: boolean;
}
const AmountDisplay = () => {
  const { list } = useContext<TransactioncontextType | any>(
    TransactionContext
  );
  const [isHidden, setIsHidden] = useState(false);
  return (
    <View>
      <View style={styles.container}>
        <AutoText isHidden={isHidden} amount={CalculateExpenseSummary(list).total} />
        <Pressable onPress={() => setIsHidden(!isHidden)}>
          <FontAwesome6 size={vh(3.5)} name={isHidden ? "eye-slash" : "eye"} />
        </Pressable>
      </View>
      <View style={styles.incExp}>
        <DisplayCard title="Income" amount={CalculateExpenseSummary(list).income} isHidden={isHidden} />
        <DisplayCard title="Expense" amount={CalculateExpenseSummary(list).expense} isHidden={isHidden} />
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
