import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { vh, vw } from "@/helpers/responsivesizes";
import { formatCurrency } from "@/helpers/pricecustomization";

interface props {
  amount: number;
  isHidden?: boolean;
}
const AutoText = ({ amount, isHidden = false }: props) => {
  const text = isHidden ? "******" : formatCurrency(amount);
  return (
    <Text
      style={{
        fontSize: Math.max(
          vh(1.8),
          Math.min(vh(4.5), vw(75) / (text.length / 2))
        ),
        fontWeight: "500",
        textAlignVertical:"bottom"
      }}
    >
      {text}
    </Text>
  );
};

export default AutoText;

const styles = StyleSheet.create({});
