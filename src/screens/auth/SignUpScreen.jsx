import { StyleSheet, Text, View, Image, Alert } from "react-native";
import { IMAGES } from "../../constant/images-path";
import { s, vs } from "react-native-size-matters";
import AppTextInputs from "../../components/inputs/AppTextInputs";
import { useState } from "react";
import { sharedPaddingHorizontal } from "../../styles/SharedStyles";
import AppText from "../../components/texts/AppText";
import AppButton from "../../components/buttons/AppButton";
import { AppColors } from "../../styles/colors";
import { useNavigation } from "@react-navigation/native";
import * as yup from "yup";
import AppTextInputController from "../../components/inputs/AppTextInputController";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../config/firebase";
import { showMessage } from "react-native-flash-message";
import { useTranslation } from "react-i18next";

const SignUpScreen = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [UserName, setUserName] = useState("");

  const {t} = useTranslation()

  const schema = yup.object({
    userName: yup
      .string()
      .required(t("Validation_Username_Required"))
      .min(3, t("Validation_Username_Min"))
      .max(6, t("Validation_Username_Max")),

    userEmail: yup
      .string()
      .email(t("Validation_Email_Incorrect"))
      .required(t("Validation_Email_Required")),

    password: yup
      .string()
      .required(t("Validation_Password_Required"))
      .min(8, t("Validation_Password_Min"))
  });

  const navigateToLogin = async (formData) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.userEmail,
        formData.password,
      )
      Alert.alert(t("Signup_Successful"))
      console.log(userCredential);
      setTimeout(() => {
        navigation.navigate("Login")
      }, 3000)
    } catch (error) {
      let errorMessage = ""
      if (error.code === "auth/email-already-in-use") {
        errorMessage = t("Error_Email_In_Use")
      } else if (error.code === "auth/invalid-email") {
        errorMessage = t("Error_Invalid_Email")
      } else if (error.code === "auth/weak-password") {
        errorMessage = t("Error_Weak_Password")
      } else {
        errorMessage = t("Error_Unknown")
      }
      showMessage({
        type: "danger",
        message: errorMessage
      })
    }
  }

  const { control, handleSubmit } = useForm({
    resolver: yupResolver(schema)
  });

  return (
    <View style={styles.container}>
      <Image source={IMAGES.appLogo} style={styles.logo} />
      <AppTextInputController control={control} name={"userName"} placeholder={t("Placeholder_Username")} onChangeText={setUserName} />
      <AppTextInputController control={control} name={"userEmail"} placeholder={t("Placeholder_Email")} onChangeText={setEmail} />
      <AppTextInputController
        control={control}
        name={"password"}
        placeholder={t("Placeholder_Password")}
        onChangeText={setPassword}
        secureTextEntry
      />
      <AppText style={styles.appName}>{t("App_Name")}</AppText>
      <AppButton title={t("Create_Account")}
        onPress={handleSubmit(navigateToLogin)}
      />
      <AppButton
        title={t("Navigate_To_Login")}
        style={styles.signInButton}
        textColor={AppColors.black}
        onPress={() => navigation.navigate("Login")}
      />
    </View>
  );
};

export default SignUpScreen;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingHorizontal: sharedPaddingHorizontal,
  },
  logo: {
    height: s(200),
    width: s(200),
    marginBottom: vs(30),
  },
  appName: {
    fontSize: s(16),
    marginBottom: vs(15),
  },
  signInButton: {
    backgroundColor: AppColors.white,
    borderWidth: 1,
    marginTop: vs(15),
    borderColor: AppColors.primaryColor,
  },
});
