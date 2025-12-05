import { StyleSheet, Image, View } from 'react-native'
import { AppColors } from '../../styles/colors'
import { scale as s, vs } from 'react-native-size-matters'
import { IMAGES } from '../../constant/images-path'

const HomeHeader = () => {
  return (
    <View style={styles.container}>
      <Image style={styles.image} source={IMAGES.appLogo}/>
    </View>
  )
}

export default HomeHeader

const styles = StyleSheet.create({
    container: {
        backgroundColor: AppColors.primaryColor,
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        height: vs(60),
        width: s(90),
        tintColor: AppColors.white,
    }
})