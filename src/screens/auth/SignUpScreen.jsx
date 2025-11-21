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

const SignUpScreen = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [UserName, setUserName] = useState("");

  const schema = yup.object({
    userName: yup
      .string()
      .required("User name is required")
      .min(3, "User name must be at least 3 characters")
      .max(6, "User name can not exceed more than 6 characters"),

    userEmail: yup
      .string()
      .email("Email is not correct")
      .required("Email is required"),

    password: yup
      .string()
      .required("Password is required")
      .min(8, "Password must be at least 8 characters")
  });

  const navigateToLogin = async (formData) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.userEmail,
        formData.password,
      )
      Alert.alert("Sign up successful")
      console.log(userCredential);
      setTimeout(() => {
        navigation.navigate("Login")
      }, 3000)
    } catch (error) {
      let errorMessage = ""
      if (error.code === "auth/email-already-in-use") {
        errorMessage = "Email is already in use"
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "Email is invalid"
      } else if (error.code === "auth/weak-password") {
        errorMessage = "Password is too weak"
      } else {
        errorMessage = "An unkown error occured"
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
      <AppTextInputController control={control} name={"userName"} placeholder="Username..." onChangeText={setUserName} />
      <AppTextInputController control={control} name={"userEmail"} placeholder="Enter Email..." onChangeText={setEmail} />
      <AppTextInputController
        control={control}
        name={"password"}
        placeholder="Password..."
        onChangeText={setPassword}
        secureTextEntry
      />
      <AppText style={styles.appName}>Smart E-Commerce</AppText>
      <AppButton title="Create New Account"
        onPress={handleSubmit(navigateToLogin)}
      />
      <AppButton
        title="Go To Login"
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
