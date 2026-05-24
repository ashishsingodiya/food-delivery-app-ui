import { createNativeStackNavigator } from '@react-navigation/native-stack'
import React from 'react'

import CartScreen from '../screens/cart/CartScreen'
import HomeScreen from '../screens/home/HomeScreen'
import RestaurantDetailScreen from '../screens/restaurant/RestaurantDetailScreen'

const Stack = createNativeStackNavigator()

const HomeStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
      />

      <Stack.Screen
        name="RestaurantDetail"
        component={RestaurantDetailScreen}
      />

      <Stack.Screen
        name="Cart"
        component={CartScreen}
      />
    </Stack.Navigator>
  )
}

export default HomeStack