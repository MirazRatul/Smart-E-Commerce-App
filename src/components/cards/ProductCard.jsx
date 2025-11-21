import { StyleSheet, Image, View, TouchableOpacity } from "react-native";
import React from "react";
import { AppColors } from "../../styles/colors";
import { scale as s, vs } from "react-native-size-matters";
import AppText from "../texts/AppText";
import { Ionicons } from "@expo/vector-icons";
import { commonStyles } from "../../styles/SharedStyles";

const ProductCard = ({imageURL, title, price, onPress, onAddToCartPress}) => {
  return (
    <View style={styles.container}>
      {/* AddtoCart button */}
      <TouchableOpacity style={styles.addToCartButton} onPress={onAddToCartPress}>
        <Ionicons name="cart" size={s(15)} color={AppColors.white} />
      </TouchableOpacity>

      {/* Image UI */}
      <View style={styles.imageContainer}>
        <Image
          style={styles.image}
          source={{
            uri: imageURL,
          }}
        />
      </View>

      {/* Details UI */}
      <View style={styles.detailsContainer}>
        <AppText variant="bold" style={styles.titleText}>
          {title}
        </AppText>
        <AppText variant="bold" style={styles.priceText}>${price}</AppText>
      </View>
    </View>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  container: {
    width: s(160),
    height: vs(190),
    backgroundColor: AppColors.white,
    borderRadius: s(10),
    ...commonStyles.shadow,
  },
  imageContainer: {
    overflow: "hidden",
    borderTopLeftRadius: s(10),
    borderTopRightRadius: s(10),
    width: "100%",
    height: vs(130),
  },
  image: {
    height: "100%",
    width: "100%",
    resizeMode: "contain",
  },
  detailsContainer: {
    flex: 1,
    paddingTop: 8,
    paddingBottom: vs(15),
    paddingHorizontal: s(8),
  },
  titleText: {
    fontSize: s(14),
    color: AppColors.primary,
    marginTop: vs(7),
  },
  addToCartButton: {
    height: s(28),
    width: s(28),
    position: "absolute",
    left: s(5),
    top: s(5),
    borderRadius: s(14),
    backgroundColor: AppColors.primaryColor,
    zIndex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
