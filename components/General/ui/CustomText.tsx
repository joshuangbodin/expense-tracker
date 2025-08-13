import { StyleSheet, Text, View } from "react-native";
import React, { ReactNode } from "react";
import { vh } from "@/helpers/responsivesizes";

interface props {
  children?: ReactNode;
  style?: any;
  size?: number;
  color?: string;
}

const CustomText = ({ children, style, size, color }: props) => {
  return (
    <Text style={[styles.Text, style, { fontSize: size }, { color }]}>
      {children}
    </Text>
  );
};

export default CustomText;

const styles = StyleSheet.create({
  Text: {
    fontSize: vh(1.8),
  },
});
