import { FlatList, StyleSheet, Text, View } from "react-native";
import React from "react";
import HomeHeader from "../../components/headers/HomeHeader";
import EmptyCart from "./EmptyCart";
import { AppColors } from "../../styles/colors";
import CartItems from "./CartItems";
import TotalsView from "./TotalsView";
import { sharedPaddingHorizontal } from "../../styles/SharedStyles";
import AppButton from "../../components/buttons/AppButton";
import { useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { addItemToCart, removeItemFromCart, removeProductFromCart } from "../../store/reducers/CartSlice";
import { shippingFee, Taxes } from "../../constant/constants";
import { useTranslation } from "react-i18next";

const CartScreen = () => {
  const navigation = useNavigation();
  const { items } = useSelector((state) => state.cartSlice);
  const dispatch = useDispatch();
  const totalPriceOfItems = items.reduce((acc, item) => acc + item.sum, 0);
  const finalAmount = totalPriceOfItems + shippingFee + Taxes;
  const {t} = useTranslation();

  console.log(items);

  return (
    <View style={styles.container}>
      <HomeHeader />
      {items.length > 0 ? (<View style={{ paddingHorizontal: sharedPaddingHorizontal, flex: 1 }}>
        <FlatList
          data={items}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => {
            return <CartItems {...item} price={item.sum}
              onReduceItem={() => dispatch(removeItemFromCart(item))}
              onDeletePress={() => dispatch(removeProductFromCart(item))}
              onIncreasePress={() => dispatch(addItemToCart(item))}
            />;
          }}
          showsVerticalScrollIndicator={false}
        />
        <TotalsView itemPrice={totalPriceOfItems} orderTotal={finalAmount} />
        <AppButton
          title={t("Continue")}
          onPress={() => navigation.navigate("checkout")}
        />
      </View>) : (
        <EmptyCart />
      )}
    </View>
  );
};
export default CartScreen;
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: AppColors.white },
});
