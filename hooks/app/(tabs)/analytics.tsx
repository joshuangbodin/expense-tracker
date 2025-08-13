import ScreenWrapper from "@/components/General/ScreenWrapper";
import { lightTheme } from "@/constants/Colors";
import { vw } from "@/helpers/responsivesizes";
import React from "react";
import { StyleSheet } from "react-native";
import { PieChart } from "react-native-gifted-charts";

const analytics = () => {
  const data = [
    { value: 54, color: lightTheme.Secondary },
    { value: 74, color: lightTheme.primary },
    { value: 67 },
  ];
  return (
    <ScreenWrapper>
      <PieChart
        innerRadius={80}
        labelsPosition="outward"
        showText
        data={data}
        donut
      />
    </ScreenWrapper>
  );
};

export default analytics;

const styles = StyleSheet.create({
  container: {
    backgroundColor: lightTheme.white,
    paddingHorizontal: vw(3),
  },
});
