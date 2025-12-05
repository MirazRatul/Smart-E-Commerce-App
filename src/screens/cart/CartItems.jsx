import { StyleSheet, Image, View, Pressable } from "react-native";
import React from "react";
import { scale as s, vs } from "react-native-size-matters";
import AppText from "../../components/texts/AppText";
import { AppColors } from "../../styles/colors";
import { AntDesign, FontAwesome } from "@expo/vector-icons";
import { IS_ANDROID } from "../../constant/constants";
import { useTranslation } from "react-i18next";

const CartItems = ({
  title,
  price,
  imageURL,
  qty,
  onDeletePress,
  onIncreasePress,
  onReduceItem,
}) => {
  const { t } = useTranslation();
  return (
    <View style={styles.container}>
      {/* Image Container */}
      <View style={styles.imageContainer}>
        <Image
          style={styles.image}
          source={{
            uri: imageURL,
          }}
        />
      </View>

      {/* Details Container */}
      <View style={styles.detailsContainer}>
        <AppText variant="medium" style={styles.textTitle}>
          {title}
        </AppText>
        <AppText variant="bold" style={styles.textPrice}>
          ${price}
        </AppText>
        <View style={styles.qtyContainer}>
          <Pressable onPress={onIncreasePress} style={styles.iconButton}>
            <FontAwesome
              name="plus"
              size={s(10)}
              color={AppColors.primaryColor}
            />
          </Pressable>
          <AppText style={styles.textQty}>{qty}</AppText>
          <Pressable onPress={onReduceItem} style={styles.iconButton}>
            <FontAwesome
              name="minus"
              size={s(10)}
              color={AppColors.primaryColor}
            />
          </Pressable>
        </View>
      </View>

      {/* Delete Button Container */}
      <View style={styles.deleteContainer}>
        <Pressable onPress={onDeletePress} style={styles.deleteButton}>
          <AntDesign
            name="delete"
            size={s(14)}
            color={AppColors.redColor}
            onPress={onDeletePress}
          />
          <AppText variant="medium" style={styles.deleteText}>
            {t("Item_Delete")}
          </AppText>
        </Pressable>
      </View>
    </View>
  );
};

export default CartItems;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    width: "100%",
    borderBottomWidth: 1,
    paddingBottom: vs(4),
    borderColor: AppColors.blueGray,
  },
  imageContainer: {
    flex: 1.5,
    justifyContent: "center",
    alignItems: "center",
  },
  detailsContainer: {
    flex: 3.5,
  },
  deleteContainer: {
    flex: IS_ANDROID ? 1.2 : 1.1,
    justifyContent: "flex-end",
    paddingEnd: s(12),
  },
  image: {
    height: s(80),
    width: s(80),
    borderRadius: s(5),
  },
  textTitle: {
    fontSize: s(14),
    color: AppColors.primaryColor,
    marginTop: vs(5),
  },
  textPrice: {
    fontSize: s(14),
    color: AppColors.primaryColor,
    marginVertical: vs(5),
  },
  deleteText: {
    marginLeft: 7,
    color: AppColors.medGray,
    fontSize: s(12),
    marginTop: 3,
  },
  deleteButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  qtyContainer: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    paddingHorizontal: s(5),
    borderRadius: s(30),
    borderWidth: s(1),
    borderColor: AppColors.blueGray,
    width: s(80),
    paddingVertical: vs(5),
  },
  iconButton: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: AppColors.lightGray,
    padding: s(5),
    height: s(20),
    width: s(20),
    borderRadius: s(10),
  },
  textQty: {
    flex: 1,
    textAlign: "center",
    color: AppColors.primaryColor,
  },
});
