import React from 'react'
import { Button, StyleSheet, Text, View } from 'react-native'
import { useAuth } from '../../context/AuthContext'

const SignUpScreen = () => {
    const { login } = useAuth()
    return (
        <View>
            <Text>SignUpScreen</Text>
            <Button title="Sign" onPress={login} />
        </View>
    )
}

export default SignUpScreen

const styles = StyleSheet.create({})