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
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../config/firebase";
import { showMessage } from "react-native-flash-message";
import { useDispatch } from "react-redux";
import { setUserData } from "../../store/reducers/UserSlice";
import { useTranslation } from "react-i18next";

const SignInScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const { t } = useTranslation();

  const schema = yup.object({
    userEmail: yup
      .string()
      .email(t("Validation_Email_Incorrect"))
      .required(t("Validation_Email_Required")),

    password: yup
      .string()
      .required(t("Validation_Password_Required"))
      .min(8, t("Validation_Password_Min")),
  });

  const { control, handleSubmit } = useForm({
    resolver: yupResolver(schema),
  });

  const navigateToProduct = async (formData) => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        formData.userEmail,
        formData.password
      );
      Alert.alert(t("Login_Successful"));
      console.log(userCredential);

      const userObject = {
        email: userCredential.user.email,
        uid: userCredential.user.uid,
      };

      dispatch(setUserData(userObject));
      navigation.reset({
        index: 0,
        routes: [{ name: "BottomTabs" }],
      });
    } catch (error) {
      let errorMessage = "";
      if (error.code === "auth/invalid-credential") {
        errorMessage = t("Error_Wrong_Credentials");
      } else if (error.code === "auth/user-not-found") {
        errorMessage = t("Error_User_Not_Found");
      } else {
        errorMessage = t("Error_Occurred");
      }
      showMessage({
        type: "danger",
        duration: 3000,
        message: errorMessage,
      });
    }
  };

  return (
    <View style={styles.container}>
      <Image source={IMAGES.appLogo} style={styles.logo} />
      <AppTextInputController
        control={control}
        name={"userEmail"}
        placeholder={t("Placeholder_Email")}
        onChangeText={setEmail}
      />
      <AppTextInputController
        control={control}
        name={"password"}
        placeholder={t("Placeholder_Password")}
        onChangeText={setPassword}
        secureTextEntry
      />
      <AppText style={styles.appName}>{t("App_Name")}</AppText>
      <AppButton
        title={t("Sign_In_Button")}
        onPress={handleSubmit(navigateToProduct)}
      />
      <AppButton
        title={t("Sign_Up_Button")}
        style={styles.registerButton}
        textColor={AppColors.black}
        onPress={() => navigation.navigate("SignUp")}
      />
    </View>
  );
};

export default SignInScreen;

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
  registerButton: {
    backgroundColor: AppColors.white,
    borderWidth: 1,
    marginTop: vs(15),
    borderColor: AppColors.primaryColor,
  },
});
