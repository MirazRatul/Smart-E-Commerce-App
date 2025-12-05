import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { AppColors } from "../../styles/colors";
import { scale as s, vs } from "react-native-size-matters";
import AppText from "../../components/texts/AppText";
import AppButton from "../../components/buttons/AppButton";
import { useNavigation } from "@react-navigation/native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

const EmptyCart = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();
  return (
    <View style={styles.container}>
      <MaterialCommunityIcons
        name="shopping-outline"
        size={s(100)}
        color={AppColors.primaryColor}
        style={styles.icon}
      />
      <AppText variant="bold" style={styles.title}>
        {t("Empty_Cart_Title")}
      </AppText>
      <AppText variant="medium" style={styles.subTitle}>
        {t("Empty_Cart_Subtitle")}
      </AppText>
      <AppButton
        style={styles.button}
        title={t("Start_Shopping")}
        onPress={() => navigation.navigate("home")}
      />
    </View>
  );
};

export default EmptyCart;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: s(20),
  },
  title: {
    fontSize: s(20),
    color: AppColors.primaryColor,
    marginBottom: vs(10),
  },
  subTitle: {
    fontSize: s(16),
    color: AppColors.medGray,
    textAlign: "center",
    marginBottom: vs(20),
  },
  button: {
    width: "80%",
  },
  icon: {
    marginBottom: vs(20),
    opacity: .1,
  }
});
