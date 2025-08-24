import ScreenWrapper from "@/components/General/ScreenWrapper";
import CustomText from "@/components/General/ui/CustomText";
import GoBack from "@/components/General/ui/GoBack";
import CategoryList from "@/components/new/CategoryList";
import Toggle from "@/components/new/Toggle";
import { lightTheme } from "@/constants/Colors";
import { expenseCategories, incomeCategories } from "@/constants/data";
import { vh, vw } from "@/helpers/responsivesizes";
import React, { useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { TextInput } from "react-native-gesture-handler";

const newEntry = () => {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState<Number>();
  const [description, setDescription] = useState("");
  const [type, setType] = useState<"Income" | "Expense">("Income");
  const [category, setCategory] = useState("");
  return (
    <ScreenWrapper style={styles.container}>
      {/* top */}
      <View style={styles.top}>
        <GoBack />
        <CustomText size={vh(3)}>New Entry</CustomText>
        <TouchableOpacity>
          <CustomText color={lightTheme.Secondary} size={vh(2.2)}>
            Save
          </CustomText>
        </TouchableOpacity>
      </View>

      {/* form */}
      <View>
        <TextInput
          value={name}
          onChangeText={(value) => setName(value)}
          style={styles.input}
          placeholderTextColor={lightTheme.gray3}
          placeholder="Transaction name"
        />
        <TextInput
          value={amount ? String(amount) : ""}
          onChangeText={(value) => setAmount(Number(value))}
          style={styles.input}
          placeholderTextColor={lightTheme.gray3}
          placeholder="₦Amount"
        />
        <TextInput
          value={description}
          onChangeText={(value) => setDescription(value)}
          style={[styles.input, { height: vh(12) }]}
          multiline
          placeholderTextColor={lightTheme.gray3}
          placeholder="Description (optional)"
        />

        <View>
          <CustomText size={vh(2)} color={lightTheme.gray3}>Category</CustomText>
          <Toggle
            leftClick={() => {
              setType("Income");
            }}
            rightClick={() => {
              setType("Expense");
            }}
          />

          <CategoryList
            active={category}
            setCategory={(val: string) => setCategory(val)}
            data={type == "Income" ? incomeCategories : expenseCategories}
          />
        </View>
      </View>
    </ScreenWrapper>
  );
};

export default newEntry;

const styles = StyleSheet.create({
  container: {
    backgroundColor: lightTheme.white,
    paddingHorizontal: vw(3),
  },
  top: {
    marginVertical: vh(1.5),
    flexDirection: "row",
    gap: vw(3),
    alignItems: "center",
    justifyContent: "space-between",
  },

  input: {
    width: "100%",
    height: vh(7),
    backgroundColor: lightTheme.gray1,
    borderColor: lightTheme.gray2,
    borderWidth: 1,
    borderRadius: vh(1.7),
    marginVertical: vh(1),
    paddingHorizontal: 20,
    fontSize: vh(1.9),
  },
});
