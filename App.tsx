import { NavigationContainer } from '@react-navigation/native'
import React from 'react'
import { StyleSheet } from 'react-native'
import AuthProvider from './src/context/AuthContext'
import CartProvider from './src/context/CartContext'
import RootNavigator from './src/navigation/RootNavigator'
import linking from './src/navigation/linking'

const App = () => {
  return (
    <CartProvider>
      <AuthProvider>
        <NavigationContainer linking={linking}>
          <RootNavigator />
        </NavigationContainer>
      </AuthProvider>
    </CartProvider>
  )
}

export default App

const styles = StyleSheet.create({})