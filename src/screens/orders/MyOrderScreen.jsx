import { FlatList, StyleSheet, View } from "react-native";
import React from "react";
import OrderItem from "./OrderItem";
import { scale as s } from "react-native-size-matters";
import { AppColors } from "../../styles/colors";


const orderData = [
  {
    id: 1,
    date: "2025-01-01",
    totalAmount: 120.5,
    totalPrice: "$150",
  },
  {
    id: 2,
    date: "2025-01-02",
    totalAmount: 75.0,
    totalPrice: "$90",
  },
  {
    id: 3,
    date: "2025-01-03",
    totalAmount: 200.25,
    totalPrice: "$250",
  },
];

const MyOrderScreen = () => {
  return (
    <View style={styles.container}>
      <FlatList
        data={orderData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {
          return (
            <OrderItem
              totalPrice={item.totalPrice}
              totalAmount={item.totalAmount}
              date={item.date}
            />
          );
        }}
      />
    </View>
  );
};

export default MyOrderScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: s(12),
    backgroundColor: AppColors.white,
  },
});
