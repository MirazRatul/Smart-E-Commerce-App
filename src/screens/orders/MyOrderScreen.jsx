import { FlatList, StyleSheet, View } from "react-native";
import React, { useEffect, useState } from "react";
import OrderItem from "./OrderItem";
import { scale as s, vs } from "react-native-size-matters";
import { AppColors } from "../../styles/colors";
import { fetchUserOrders } from "../../config/dataServices";
import { getDateFromFireStoreTimeStampObject } from "../../helpers/DateTimeHelper";
import HomeHeader from "../../components/headers/HomeHeader";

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
  const [ordersList, setOrdersList] = useState([]);

  const getOrders = async () => {
    const response = await fetchUserOrders();
    setOrdersList(response);
  };

  useEffect(() => {
    getOrders();
  }, []);

  return (
    <>
      <HomeHeader />
      <View style={styles.container}>
        <FlatList
          data={ordersList}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => {
            return (
              console.log("Order Item is: ", JSON.stringify(item, null, 3)),
              (
                <OrderItem
                  totalPrice={item.totalPrice}
                  totalAmount={item.totalProductSum}
                  date={getDateFromFireStoreTimeStampObject(item.createdAt)}
                />
              )
            );
          }}
        />
      </View>
    </>
  );
};

export default MyOrderScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: vs(20),
    paddingHorizontal: s(12),
    backgroundColor: AppColors.white,
  },
});
