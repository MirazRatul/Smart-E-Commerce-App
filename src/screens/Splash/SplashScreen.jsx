import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { AppColors } from '../../styles/colors'
import { scale as s, vs } from 'react-native-size-matters'

const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <Image 
       source={require("../../assets/images/app-logo.png")}
       style={styles.image}
      />
    </View>
  )
}

export default SplashScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: AppColors.white,
        justifyContent: 'center',
        alignItems: 'center'
    },
    image: {
        height: s(400),
        width: s(400),
    }
})