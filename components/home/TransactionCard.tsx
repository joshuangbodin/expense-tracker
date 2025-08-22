import { vh, vw } from "@/helpers/responsivesizes";
import React from "react";
import { StyleSheet, View } from "react-native";
import CustomText from "../General/ui/CustomText";

import { lightTheme } from "@/constants/Colors";
import { formatCurrency } from "@/helpers/pricecustomization";
import { Feather, FontAwesome } from "@expo/vector-icons";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";

const THRESH_HOLD = -1 * vw(50);

interface transaction {
  name: string;
  amount: number;
  time: string;
  type: string;
}

const TransactionCard = ({ name, amount, time, type }: transaction) => {
  const transX = useSharedValue(0);
  const deleteWidth = useSharedValue(0);
  const display = useSharedValue<"flex" | "none">("flex");

  const swipeGesture = Gesture.Pan()
    .onUpdate((event) => {
      if (event.translationX < 0) {
        transX.value = event.translationX;
        if (event.translationX < -vh(10))
          deleteWidth.value = -1 * event.translationX;
      } else {
        transX.value = 0;
        deleteWidth.value = 0;
        display.value = "flex";
      }
    })
    .onEnd(() => {
      if (transX.value > THRESH_HOLD) {
        if (transX.value !== 0) {
          deleteWidth.value = vh(10);
          transX.value = -vh(10);
        }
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
        [lightTheme.white, lightTheme.gray2]
      ),
    };
  });

  const deleteStyles = useAnimatedStyle(() => {
    return {
      width: deleteWidth.value,
      right: -deleteWidth.value,
      display: display.value,
    };
  });

  return (
    <GestureDetector gesture={swipeGesture}>
      <Animated.View style={[styles.container, animatedStyles]}>
        <View style={styles.left}>
          <Feather size={vh(2.5)} color={lightTheme.primary} name="droplet" />
        </View>
        <View style={styles.right}>
          <View style={styles.textup}>
            <CustomText style={{ fontWeight: "500" }} size={vh(2)}>
              {name}
            </CustomText>
            <CustomText style={{ fontWeight: "500" }} size={vh(2.2)}>
              {formatCurrency(amount)}
            </CustomText>
          </View>
          <View style={styles.textup}>
            <CustomText color={lightTheme.gray3}>{time}</CustomText>
            <CustomText color={lightTheme.gray3}>{type}</CustomText>
          </View>
        </View>
        <Animated.View style={[styles.delete, deleteStyles]}>
          <FontAwesome color={lightTheme.white} size={vh(3)} name="trash" />
        </Animated.View>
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
    borderRadius: vw(4),
    position: "relative",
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

  delete: {
    backgroundColor: lightTheme.red,
    width: vh(10),
    height: "100%",
    borderRadius: vw(2),
    justifyContent: "center",
    alignItems: "center",
    marginLeft: vw(2),
    position: "absolute",
    right: -vh(8),
  },
});
