import ScreenWrapper from "@/components/General/ScreenWrapper";
import CustomButton from "@/components/General/ui/CustomButton";
import CustomText from "@/components/General/ui/CustomText";
import AmountDisplay from "@/components/home/AmountDisplay";
import Card from "@/components/home/Card";
import TransactionCard from "@/components/home/TransactionCard";
import { lightTheme } from "@/constants/Colors";
import { mocktransactions } from "@/constants/falsedata";
import { vh, vw } from "@/helpers/responsivesizes";
import { Feather, FontAwesome6, Ionicons } from "@expo/vector-icons";
import React from "react";
import { FlatList, Pressable, StyleSheet, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

const home = () => {
  return (
    <ScreenWrapper style={styles.container}>
      <View style={styles.top}>
        <View>
          <CustomText style={{ fontWeight: "500" }} size={vh(3)}>
            Hi , Joshua
          </CustomText>
          <CustomText color={lightTheme.gray3}>Welcome Back</CustomText>
        </View>

        <Pressable>
          <Ionicons size={vh(4)} name={"notifications-outline"} />
        </Pressable>
      </View>

      {/* amount display */}
      <View
        style={{
          marginTop: vh(2),
          borderBottomWidth: vh(2.5),
          paddingBottom: vh(4),
          borderColor: lightTheme.gray1,
        }}
      >
        <CustomText size={vh(2)} color={lightTheme.gray3}>
          Wallet Balance
        </CustomText>
        <AmountDisplay />

        <View style={styles.cardbanner}>
          <CustomText
            style={{ fontWeight: "500", marginRight: vw(9) }}
            size={vh(2)}
          >
            Cards
          </CustomText>
          <Pressable
            style={[
              styles.addBtn,
              { backgroundColor: lightTheme.Secondary, padding: vh(1) },
            ]}
          >
            <View style={styles.addBtn}>
              <Ionicons color={lightTheme.white} size={vh(2.5)} name={"add"} />
            </View>
          </Pressable>

          <FlatList
            horizontal
            data={[1, 2]}
            showsHorizontalScrollIndicator={false}
            renderItem={({ index }) => <Card index={index} key={index} />}
          />
        </View>

        <View style={styles.transactionbanner}>
          <CustomButton
            text="Send"
            logo={() => (
              <Feather
                size={vh(2.5)}
                color={lightTheme.white}
                name="arrow-up-circle"
              />
            )}
            style={styles.transactionbuttons}
          />
          <CustomButton
            text="Receive"
            textColor={lightTheme.primary}
            logo={() => (
              <Feather
                size={vh(2.5)}
                color={lightTheme.primary}
                name="arrow-down-circle"
              />
            )}
            style={[
              styles.transactionbuttons,
              { backgroundColor: lightTheme.Secondary },
            ]}
          />
          <Pressable>
            <Feather
              size={vh(4)}
              color={lightTheme.primary}
              name={"more-horizontal"}
            />
          </Pressable>
        </View>
      </View>
      <View>
        <GestureHandlerRootView>
          <FlatList
            ListHeaderComponent={
              <View style={styles.listHeader}>
                <CustomText style={{ fontWeight: "500" }} size={vh(2.5)}>
                  Recent Activity
                </CustomText>
                <Pressable style={styles.details}>
                  <CustomText
                    style={{ fontWeight: "500" }}
                    color={lightTheme.primary}
                  >
                    See Details
                  </CustomText>
                  <FontAwesome6
                    color={lightTheme.primary}
                    size={vh(1.7)}
                    name="chevron-right"
                  />
                </Pressable>
              </View>
            }
            data={mocktransactions}
            showsVerticalScrollIndicator={false}
            renderItem={({ item, index }) => (
              <TransactionCard key={index} {...item} />
            )}
          />
        </GestureHandlerRootView>
      </View>
    </ScreenWrapper>
  );
};

export default home;

const styles = StyleSheet.create({
  container: {
    backgroundColor: lightTheme.white,
    paddingHorizontal: vw(3),
  },

  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: vh(1),
  },

  cardbanner: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: vh(3),
    gap: vw(2),
  },

  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: vh(2.5),
  },

  details: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  addBtn: {
    backgroundColor: lightTheme.primary,
    borderRadius: 1000,
    padding: 4,
  },

  transactionbanner: {
    flexDirection: "row",
    gap: vw(2),
    alignItems: "center",
  },

  transactionbuttons: {
    height: vh(6),
    width: vw(40),
    borderRadius: 1000,
  },
});
