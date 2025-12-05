import { StyleSheet, Text, View } from "react-native";
import React from "react";
import HomeHeader from "../../components/headers/HomeHeader";
import ProfileSectionButton from "../../components/buttons/ProfileSectionButton";
import { AppColors } from "../../styles/colors";
import { sharedPaddingHorizontal } from "../../styles/SharedStyles";
import { scale as s, vs } from "react-native-size-matters";
import AppText from "../../components/texts/AppText";
import { useNavigation } from "@react-navigation/native";
import { SheetManager } from "react-native-actions-sheet";
import LanguageBottomSheet from "../../components/language/LanguageBottomSheet";
import { useTranslation } from "react-i18next";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { signOut } from "firebase/auth";
import { auth } from "../../config/firebase";

const ProfileScreen = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const handleLogout = async () => {
    await AsyncStorage.removeItem("UserData");
    await signOut(auth);
    navigation.reset({
      index: 0,
      routes: [{ name: "AuthStack" }],
    });
  };

  return (
    <View style={styles.container}>
      <HomeHeader />
      <View style={{ paddingHorizontal: sharedPaddingHorizontal }}>
        <ProfileSectionButton
          title={t("My_Orders")}
          onPress={() => navigation.navigate("MyOrders")}
        />
        <ProfileSectionButton
          title={t("Language")}
          onPress={() => SheetManager.show("LANG_SHEET")}
        />
        <ProfileSectionButton title={t("Logout")} onPress={handleLogout}/>
      </View>
      <LanguageBottomSheet />
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.white,
  },
  welcomeText: {
    fontSize: s(18),
    marginTop: vs(10),
  },
});
