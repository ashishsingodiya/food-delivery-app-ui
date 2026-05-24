import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../../context/AuthContext';

const LoginScreen = () => {
    const navigation = useNavigation<any>()
    const { login } = useAuth()
    return (
        <View>
            <Text>LoginScreen</Text>
            <Button title="Login" onPress={login} />
            <Button title="Don't have account?" onPress={() => navigation.replace("Signup")} />
        </View>
    )
}

export default LoginScreen

const styles = StyleSheet.create({})