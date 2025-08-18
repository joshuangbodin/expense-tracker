import DonutChart from "@/components/analytics/DonutChart";
import StatisticGrid from "@/components/analytics/StatisticGrid";
import ScreenWrapper from "@/components/General/ScreenWrapper";
import CustomText from "@/components/General/ui/CustomText";
import { lightTheme } from "@/constants/Colors";
import { vh, vw } from "@/helpers/responsivesizes";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";

const analytics = () => {
  return (
    <ScreenWrapper style={styles.container}>
      <View style={styles.top}>
        <CustomText style={{ fontWeight: "500" }} size={vh(3)}>
          Analytics
        </CustomText>
      </View>

      {/* Chart */}
      <ScrollView
        contentContainerStyle={styles.scrollcontainer}
        showsVerticalScrollIndicator={false}
      >
        <DonutChart />
        <StatisticGrid />
        <View style={{ height: vh(30) }} />
      </ScrollView>
    </ScreenWrapper>
  );
};

export default analytics;

const styles = StyleSheet.create({
  top: { marginVertical: vh(1) },
  container: {
    backgroundColor: lightTheme.white,
    paddingHorizontal: vw(3),
  },
  scrollcontainer: {
    width: "100%",
    height: "100%",
  },
});
