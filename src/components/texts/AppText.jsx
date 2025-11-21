import { StyleSheet, Text, View } from "react-native";
import { scale as s } from "react-native-size-matters";
import { AppColors } from "../../styles/colors";
import { fonts } from "../../styles/fonts";

const AppText = ({ children, style, variant = "medium", ...rest }) => {
  return (
    <Text style={[styles[variant], style]} {...rest}>
      {children}
    </Text>
  );
};

export default AppText;

const styles = StyleSheet.create({
  bold: {
    fontSize: s(18),
    color: AppColors.black,
    fontFamily: fonts.BOLD
  },
  medium: {
    fontSize: s(16),
    color: AppColors.black,
    fontFamily: fonts.MEDIUM,
  },
});
