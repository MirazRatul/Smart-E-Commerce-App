import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useEffect } from "react";
import AppTextInputs from "../../components/inputs/AppTextInputs";
import { AppColors } from "../../styles/colors";
import {
  commonStyles,
  sharedPaddingHorizontal,
} from "../../styles/SharedStyles";
import { scale as s, vs } from "react-native-size-matters";
import AppButton from "../../components/buttons/AppButton";
import AppText from "../../components/texts/AppText";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import AppTextInputController from "../../components/inputs/AppTextInputController";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch, useSelector } from "react-redux";
import { shippingFee, Taxes } from "../../constant/constants";
import { addDoc, collection, doc } from "firebase/firestore";
import { showMessage } from "react-native-flash-message";
import { db } from "../../config/firebase";
import { emptyCart } from "../../store/reducers/CartSlice";
import { useTranslation } from "react-i18next";

const CheckOutScreen = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();
  
  const schema = yup.object({
    fullName: yup
      .string()
      .required(t("Validation_Name_Required"))
      .min(3, t("Validation_Name_Min")),

    phoneNumber: yup
      .string()
      .required(t("Validation_Phone_Required"))
      .matches(/^[0-9]+$/, t("Validation_Phone_Digits"))
      .min(11, t("Validation_Phone_Min"))
      .max(11, t("Validation_Phone_Max")),

    detailedAddress: yup
      .string()
      .required(t("Validation_Address_Required"))
      .min(15, t("Validation_Address_Min")),
  });
  const { userData } = useSelector((state) => state.userSlice);
  const { items } = useSelector((state) => state.cartSlice);
  const totalProductSum = items.reduce((acc, item) => acc + item.sum, 0);
  const totalPrice = totalProductSum + Taxes + shippingFee;
  const dispatch = useDispatch();

  const { control, handleSubmit } = useForm({
    resolver: yupResolver(schema),
  });

  const saveOrder = async (formData) => {
    try {
      const body = {
        ...formData,
        items,
        totalProductSum,
        totalPrice,
        createdAt: new Date(),
      };

      const userOrderRef = collection(doc(db, "users", userData.uid), "orders");
      await addDoc(userOrderRef, body);

      const ordersRef = collection(db, "orders");
      await addDoc(ordersRef, body);

      showMessage({ type: "success", message: t("Order_Placed_Successfully") });
      dispatch(emptyCart());
      navigation.goBack();
    } catch (error) {
      console.error("Error Saving Order: ", error);
      showMessage({ type: "danger", message: t("Error_Happened") });
    }
  };

  const UserData = () => {
    console.log("User Data is: ", JSON.stringify(userData, null, 3));
  };

  useEffect(() => {
    UserData();
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.icon}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back-outline" size={24} color="black" />
        </TouchableOpacity>
        <AppText>{t("Checkout")}</AppText>
      </View>
      <View style={styles.cardContainer}>
        <AppTextInputController
          control={control}
          name={"fullName"}
          placeholder={t("Placeholder_Full_Name")}
        />
        <AppTextInputController
          control={control}
          name={"phoneNumber"}
          keyboardType="numeric"
          placeholder={t("Placeholder_Phone_Number")}
        />
        <AppTextInputController
          control={control}
          name={"detailedAddress"}
          placeholder={t("Placeholder_Detailed_Address")}
        />
      </View>
      <View style={styles.button}>
        <View style={styles.border} />
        <AppButton title={t("Continue")} onPress={handleSubmit(saveOrder)} />
      </View>
    </View>
  );
};

export default CheckOutScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: sharedPaddingHorizontal,
  },
  header: {
    height: vs(50),
    width: "100%",
    flexDirection: "row",
    marginBottom: vs(50),
    justifyContent: "center",
    alignItems: "center",
  },
  cardContainer: {
    width: "100%",
    backgroundColor: AppColors.white,
    justifyContent: "center",
    alignItems: "center",
    ...commonStyles.shadow,
    borderRadius: s(8),
    paddingHorizontal: s(4),
    paddingTop: s(15),
    paddingBottom: vs(5),
  },
  border: {
    height: 1,
    backgroundColor: AppColors.blueGray,
    marginBottom: vs(3),
  },
  button: {
    width: "100%",
    position: "absolute",
    bottom: 0,
  },
  icon: {
    position: "absolute",
    left: 0,
  },
});
