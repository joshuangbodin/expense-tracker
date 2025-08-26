import React, { createContext, ReactNode, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { green } from "react-native-reanimated/lib/typescript/Colors";

export const lightTheme = {
  white: "#FFFFFF",
  primary: "#18083B",
  Secondary: "#D1C5EB",
  gray1: "#FAFAFA",
  gray2: "#d9d9d9",
  gray3: "#757575",
  Black: "#000000",
  red: "red",
  green:"green",
};



interface context {
  colorscheme: any;
  toggletheme: () => void;
}



