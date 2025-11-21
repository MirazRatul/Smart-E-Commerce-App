import { StyleSheet, Text, View } from "react-native";
import React from "react";
import HomeHeader from "../../components/headers/HomeHeader";
import ProfileSectionButton from "../../components/buttons/ProfileSectionButton";
import { AppColors } from "../../styles/colors";
import { sharedPaddingHorizontal } from "../../styles/SharedStyles";
import { scale as s, vs } from "react-native-size-matters";
import AppText from "../../components/texts/AppText";
import { useNavigation } from "@react-navigation/native";

const ProfileScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <HomeHeader />
      <AppText variant="medium" style={styles.welcomeText}>Hello, Miraz</AppText>
      <View style={{ paddingHorizontal: sharedPaddingHorizontal }}>
        <ProfileSectionButton title="My Orders" onPress={() => navigation.navigate("MyOrders")}/>
        <ProfileSectionButton title="Language" />
        <ProfileSectionButton title="Logout" />
      </View>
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
