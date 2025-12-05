import { StyleSheet, Text, TextInput, View } from "react-native";
import { scale as s, verticalScale as vs } from "react-native-size-matters";
import { AppColors } from "../../styles/colors";

const AppTextInputs = ({ value, onChangeText, placeholder, secureTextEntry, keyboardType, style }) => {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={AppColors.blueGray}
      secureTextEntry={secureTextEntry}
      keyboardType={keyboardType}
      style={[styles.input, style]}
    />
  );
};

export default AppTextInputs;

const styles = StyleSheet.create({
    input: {
        height: vs(40),
        borderRadius: s(25),
        borderWidth: 1,
        borderColor: AppColors.borderColor,
        paddingHorizontal: s(15),
        fontSize: s(16),
        backgroundColor: AppColors.white,
        width: '100%',
        marginBottom: vs(10),
        color: AppColors.black,
    }
});
