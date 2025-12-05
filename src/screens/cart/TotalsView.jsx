import { StyleSheet, View } from "react-native";
import React from "react";
import { scale as s, vs } from "react-native-size-matters";
import AppText from "../../components/texts/AppText";
import { AppColors } from "../../styles/colors";
import { shippingFee, Taxes } from "../../constant/constants";
import { useTranslation } from "react-i18next";

const TotalsView = ({ itemPrice, orderTotal }) => {
  const { t } = useTranslation();
  return (
    <View style={styles.mainTotalView}>
      <View style={styles.row}>
        <AppText style={styles.textTitle}>{t("Items_Price")}</AppText>
        <AppText style={styles.textPrice}>${itemPrice}</AppText>
      </View>
      <View style={styles.row}>
        <AppText style={styles.textTitle}>{t("Taxes")}</AppText>
        <AppText style={styles.textPrice}>${Taxes}</AppText>
      </View>
      <View style={styles.row}>
        <AppText style={styles.textTitle}>{t("Shipping_Fee")}</AppText>
        <AppText style={styles.textPrice}>${shippingFee}</AppText>
      </View>

      <View style={styles.separator} />

      <View style={styles.row}>
        <AppText style={styles.textTitle}>{t("Total")}</AppText>
        <AppText style={styles.textPrice}>${orderTotal}</AppText>
      </View>
    </View>
  );
};

export default TotalsView;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: vs(10),
  },
  textTitle: {
    flex: 1,
    fontSize: s(16),
  },
  textPrice: {
    fontSize: s(16),
    color: AppColors.primaryColor,
  },
  separator: {
    width: "100%",
    height: 1,
    backgroundColor: AppColors.blueGray,
    marginHorizontal: s(10),
    marginVertical: s(5),
  },
});
