import { StyleSheet, View, StatusBar } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AppColors } from '../../styles/colors'
import { IS_ANDROID } from '../../constant/constants'

const AppSafeView = ({children, style}) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={[styles.container, style]}>{children}</View>
    </SafeAreaView>
  )
}

export default AppSafeView

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: AppColors.white,
        // paddingTop: IS_ANDROID ? StatusBar.currentHeight || 0 : 0
    },
    container: {
        flex: 1
    }
})