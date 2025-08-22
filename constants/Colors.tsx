import React, { createContext, ReactNode, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const lightTheme = {
  white: "#FFFFFF",
  primary: "#18083B",
  Secondary: "#D1C5EB",
  gray1: "#FAFAFA",
  gray2: "#d9d9d9",
  gray3: "#757575",
  Black: "#000000",
  red: "red"
};
export const darkTheme = {
  white: " #FFFFFF",
  primary: "#18083B",
  Secondary: " #D1C5EB",
  gray1: "#FAFAFA",
  gray2: "#d9d9d9",
  gray3: "#757575",
  Black: "#00000",
};
const key = "UserTheme";
export const ThemeContext = createContext<context | any>({});

interface context {
  colorscheme: any;
  toggletheme: () => void;
}

interface props {
  children: ReactNode;
}

const Colors = ({ children }: props) => {
  const [theme, setTheme] = useState<"Light" | "Dark">("Light");

  useEffect(() => {
    const initial = async function () {
      const temp = await AsyncStorage.getItem(key);
      if (temp == "Light" || temp == "Dark") {
        setTheme(temp);
      }
    };

    initial();
  }, [theme]);

  const toggleTheme = function () {
    if (theme == "Light") {
      setTheme("Dark");
      AsyncStorage.setItem(key, "Dark");
    } else {
      setTheme("Light");
      AsyncStorage.setItem(key, "Light");
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default Colors;
