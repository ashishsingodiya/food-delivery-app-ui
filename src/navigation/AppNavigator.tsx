import Ionicons from '@expo/vector-icons/Ionicons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import React from 'react';
import { useCart } from '../context/CartContext';
import OrdersScreen from '../screens/orders/OrdersScreen';
import SearchScreen from '../screens/search/SearchScreen';
import HomeStack from './HomeStack';
import ProfileDrawer from './ProfileDrawer';

const Tab = createBottomTabNavigator()

const AppNavigator = () => {
  const { cartItems } = useCart()

  return (
    <Tab.Navigator screenOptions={({ route }) => {
      return {
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: any;

          if (route.name === 'HomeTab') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Search') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'Orders') {
            iconName = focused ? 'fast-food' : 'fast-food-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }


          return <Ionicons name={iconName} size={size} color={color} />
        }
      }
    }}>
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}

        options={({ route }) => {
          const routeName = getFocusedRouteNameFromRoute(route)

          return {
            title: 'Home',
            headerShown: false,

            tabBarStyle: routeName === "RestaurantDetail" || routeName === "Cart" ? { display: "none" } : undefined
          }
        }}
      />

      <Tab.Screen
        name="Search"
        component={SearchScreen}
      />

      <Tab.Screen
        name="Orders"
        component={OrdersScreen}
        options={{
          tabBarBadge: cartItems.length > 0 ? cartItems.length : undefined
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileDrawer}
        options={{ headerShown: false }}
      />
    </Tab.Navigator>
  )
}

export default AppNavigator