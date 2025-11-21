import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Controller } from 'react-hook-form'
import AppTextInputs from './AppTextInputs'
import { AppColors } from '../../styles/colors'
import AppText from '../texts/AppText'
import { scale as s, vs } from 'react-native-size-matters'

const AppTextInputController = ({ control, name, rules, placeholder, secureTextEntry, keyboardType }) => {
    return (
        <Controller
            control={control}
            name={name}
            rules={rules}
            render={({
                field: { onChange, value },
                fieldState: { error }
            }) => (
                <>
                    <AppTextInputs value={value}
                        onChangeText={onChange}
                        placeholder={placeholder}
                        secureTextEntry={secureTextEntry}
                        keyboardType={keyboardType}
                        style={ error && styles.errorInput}
                    />

                    {error && <AppText style={styles.textError}>{error.message}</AppText>}

                </>
            )}
        />
    )
}

export default AppTextInputController

const styles = StyleSheet.create({
    errorInput: {
        borderColor: AppColors.redColor,
    },
    textError: {
        color: AppColors.redColor,
        fontSize: s(12),
        textAlign: 'center',
        marginBottom: vs(10),
        marginTop: -vs(5),
    }
})