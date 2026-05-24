import React from 'react'
import { useAuth } from '../context/AuthContext'
import AppNavigator from './AppNavigator'
import AuthNavigator from './AuthNavigator'
import { Text } from 'react-native'


const RootNavigator = () => {
    const { isLoggedIn, isLoading } = useAuth()

    if (isLoading) {
        return <Text>Loading...</Text>
    }
    return (
        isLoggedIn ? <AppNavigator /> : <AuthNavigator />
    )
}

export default RootNavigator