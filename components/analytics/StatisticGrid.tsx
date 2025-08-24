import { lightTheme } from "@/constants/Colors";
import { vh, vw } from "@/helpers/responsivesizes";
import React from "react";
import { StyleSheet, View } from "react-native";
import CustomText from "../General/ui/CustomText";

interface Statprops {
  title: string;
  value: string;
  unit: string;
}

const StatisticGrid = () => {
  return (
    <View>
      <CustomText
        style={{ textAlign: "center" }}
        size={vh(2)}
        color={lightTheme.gray3}
      >
        Transaction Data
      </CustomText>

      <View style={styles.gridContainer}>
        <View style={styles.gridColumn}>
          <StatCard value={"334"} unit={"kg"} title="Highest Expense" />
          <StatCard value={"334"} unit={"kg"} title="Highest Expense" />
        </View>
        <View style={styles.gridColumn}>
          <StatCard value={"334"} unit={"kg"} title="Highest Expense" />
          <StatCard value={"334"} unit={"kg"} title="Highest Expense" />
        </View>
      </View>
    </View>
  );
};
const StatCard = ({ title, value, unit }: Statprops) => {
  return (
    <View style={[styles.statCard]}>
      <CustomText color={lightTheme.gray3} size={vh(2)}>
        {title}
      </CustomText>
      <CustomText style={{ fontWeight: "500" }} size={vh(3)}>
        {value}
      </CustomText>
      <CustomText color={lightTheme.gray3} size={vh(2)}>
        {unit}
      </CustomText>
    </View>
  );
};
export default StatisticGrid;

const styles = StyleSheet.create({
  gridContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: vh(2),
    marginBottom: vh(10),
  },
  gridColumn: {
    width: vw(45),
    height: vh(20),
    gap: vh(2),
    paddingBottom: vh(2),
  },
  statCard: {
    width: "100%",
    minHeight: vh(25),
    backgroundColor: lightTheme.gray1,
    paddingVertical: vh(3),
    paddingHorizontal: vw(3),
    borderRadius: vh(3),
    justifyContent: "space-between",
  },
});
