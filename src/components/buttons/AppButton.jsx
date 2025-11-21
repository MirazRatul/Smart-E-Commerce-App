import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AppText from "../texts/AppText";
import { scale as s, vs } from "react-native-size-matters";
import { AppColors } from "../../styles/colors";

const AppButton = ({
  onPress,
  title,
  backgroundColor = AppColors.primaryColor,
  textColor = AppColors.white,
  style,
  styleTitle,
  disabled = false,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.button, { backgroundColor: disabled ?  AppColors.disabledGray : backgroundColor }, style]}
      disabled={disabled}
    >
      <AppText style={[styles.textTitle, { color: textColor }, styleTitle]} variant="bold">
        {title}
      </AppText>
    </TouchableOpacity>
  );
};

export default AppButton;

const styles = StyleSheet.create({
  button: {
    width: "100%",
    height: vs(40),
    borderRadius: s(25),
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
  },
  textTitle: {
    fontSize: s(16),
  },
});
