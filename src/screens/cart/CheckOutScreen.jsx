import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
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

const schema = yup.object({
  fullName: yup
    .string()
    .required("Name is required")
    .min(3, "Name must be at least 3 characters"),

    phoneNumber: yup
    .string()
    .required("Phone number is required")
    .matches(/^[0-9]+$/, "Must be only digits")
    .min(11, "Phone number must be at least 11 digits")
    .max(11, "Phone number cannot exceed more than 11 digits"),
    

    detailedAddress: yup
    .string()
    .required("Address is required")
    .min(15, 'Please provide a detailed address with at least 15 characters')

})

const CheckOutScreen = () => {
  const navigation = useNavigation();


  const { control, handleSubmit } = useForm({
    resolver: yupResolver(schema)
  });

  const saveOrder = (formData) => {
    console.log(formData);
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.icon}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back-outline" size={24} color="black" />
        </TouchableOpacity>
        <AppText>Checkout</AppText>
      </View>
      <View style={styles.cardContainer}>
        <AppTextInputController control={control} name={"fullName"} placeholder="Full Name" />
        <AppTextInputController control={control} name={"phoneNumber"} keyboardType='numeric' placeholder="Phone Number" />
        <AppTextInputController control={control} name={"detailedAddress"} placeholder="Detailed Address" />
      </View>
      <View style={styles.button}>
        <View style={styles.border} />
        <AppButton title="continue" onPress={handleSubmit(saveOrder)} />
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
    paddingBottom: vs(5)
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
