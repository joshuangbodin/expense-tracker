import { StyleSheet, Text, View } from "react-native";
import React, { ReactNode } from "react";
import CustomText from "../General/ui/CustomText";
import { vh, vw } from "@/helpers/responsivesizes";

import { formatCurrency } from "@/helpers/pricecustomization";
import { Feather } from "@expo/vector-icons";
import { GestureDetector, Gesture } from "react-native-gesture-handler";
import Animated, {
  Extrapolation,
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { lightTheme } from "@/constants/Colors";

const THRESH_HOLD = -1 * vw(50);

interface transaction {
  name: string;
  amount: number;
  time: string;
  type: string;
}

const TransactionCard = ({ name, amount, time, type }: transaction) => {
  const transX = useSharedValue(0);
  const display = useSharedValue<"flex" | "none">("flex");

  const swipeGesture = Gesture.Pan()
    .onUpdate((event) => {
      if (event.translationX < 0) {
        transX.value = event.translationX;
      }
    })
    .onEnd(() => {
      if (transX.value > THRESH_HOLD) {
        transX.value = 0;
      } else {
        display.value = "none";
      }
    });

  const animatedStyles = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: transX.value }],
     
      display: display.value,
      backgroundColor: interpolateColor(
        transX.value,
        [0, THRESH_HOLD],
        [lightTheme.white, "red"]
      ),
    };
  });

  return (
    <GestureDetector gesture={swipeGesture}>
      <Animated.View style={[styles.container, animatedStyles]}>
        <View style={styles.left}>
          <Feather
            size={vh(2.5)}
            color={lightTheme.primary}
            name="dollar-sign"
          />
        </View>
        <View style={styles.right}>
          <View style={styles.textup}>
            <CustomText size={vh(2.2)}>{name}</CustomText>
            <CustomText size={vh(2.2)}>{formatCurrency(amount)}</CustomText>
          </View>
          <View style={styles.textup}>
            <CustomText color={lightTheme.gray3}>{time}</CustomText>
            <CustomText color={lightTheme.gray3}>{type}</CustomText>
          </View>
        </View>
      </Animated.View>
    </GestureDetector>
  );
};

export default TransactionCard;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: vh(1.5),
    paddingHorizontal: vw(1),
    gap: vw(3),
  },
  left: {
    width: vh(6),
    height: vh(6),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: lightTheme.Secondary,
    borderRadius: 1000,
  },
  right: {
    flex: 1,
    height: vh(6.3),
    flexDirection: "column",
    justifyContent: "space-between",
  },

  textup: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
