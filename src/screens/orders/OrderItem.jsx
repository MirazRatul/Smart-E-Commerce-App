import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { commonStyles } from "../../styles/SharedStyles";
import { moderateScale as ms, s, vs } from "react-native-size-matters";
import AppText from "../../components/texts/AppText";
import { AppColors } from "../../styles/colors";
import { useTranslation } from "react-i18next";

const OrderItem = ({ date, totalAmount, totalPrice }) => {
  const { t } = useTranslation();
  return (
    <View style={styles.cardContainer}>
      <AppText style={styles.textHeader}>{t("Order_Details")}</AppText>
      <View style={styles.separator} />
      <View style={styles.priceContainer}>
        <AppText>{t("Total_Price")} {totalPrice}</AppText>
        <AppText style={{ color: AppColors.secondaryColor }}>{totalAmount} $</AppText>
      </View>
      <View style={styles.priceContainer}>
        <AppText>{t("Date")} {date}</AppText>
        {/* <AppText style={{ color: AppColors.secondaryColor }}>{date}</AppText> */}
      </View>
    </View>
  );
};

export default OrderItem;

const styles = StyleSheet.create({
  cardContainer: {
    paddingHorizontal: s(15),
    borderRadius: s(10),
    height: vs(100),
    width: "100%",
    marginBottom: vs(10),
    justifyContent: "center",
    backgroundColor: AppColors.white,
    ...commonStyles.shadow,
  },
  textHeader: {
    fontSize: s(14),
  },
  priceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  separator: {
    height: 2,
    backgroundColor: AppColors.medGray, 
    marginVertical: vs(5),
  },
});
