import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { scale as s, vs } from "react-native-size-matters";
import { AppColors } from "../../styles/colors";
import AppText from "../texts/AppText";

const RadioWithTitle = ({title, selected, onPress}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.radioButton} onPress={onPress}>
          {selected && <View style={styles.innerCircle}></View>}
      </TouchableOpacity>
      <AppText variant="bold" style={{marginStart: s(10)}}>{title}</AppText>
    </View>
  );
};

export default RadioWithTitle;

const styles = StyleSheet.create({
  container: {
    height: vs(30),
    flexDirection: 'row',
    alignItems: 'center'
  },
  radioButton: {
    height: s(20),
    width: s(20),
    borderRadius: s(10),
    borderWidth: 2,
    borderColor: AppColors.black,
    justifyContent: 'center',
    alignItems: "center"
  },
  innerCircle: {
    height: s(10),
    width: s(10),
    borderRadius: s(5),
    backgroundColor: AppColors.black
  }
});
