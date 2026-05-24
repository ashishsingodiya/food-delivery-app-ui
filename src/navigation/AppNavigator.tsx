import Ionicons from '@expo/vector-icons/Ionicons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCart } from '../context/CartContext';
import OrdersScreen from '../screens/orders/OrdersScreen';
import SearchScreen from '../screens/search/SearchScreen';
import HomeStack from './HomeStack';
import ProfileDrawer from './ProfileDrawer';

const Tab = createBottomTabNavigator()

const AppNavigator = () => {
  const { cartItems } = useCart()
  const insets = useSafeAreaInsets()
  const cartCount = cartItems.reduce((sum: number, item: any) => sum + item.quantity, 0)
  const tabBarStyle = [
    styles.tabBar,
    {
      bottom: insets.bottom + 8,
      height: 64,
      paddingBottom: 8,
    },
  ]

  return (
    <Tab.Navigator screenOptions={({ route }) => {
      return {
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: '#E4572E',
        tabBarInactiveTintColor: '#9B9EA6',
        tabBarStyle: tabBarStyle,
        tabBarItemStyle: styles.tabItem,
        tabBarLabelStyle: styles.tabLabel,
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

          return (
            <View style={[styles.iconWrap, focused && styles.iconWrapActive]}>
              <Ionicons name={iconName} size={size} color={color} />
            </View>
          )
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

            tabBarStyle:
              routeName === "RestaurantDetail" || routeName === "Cart"
                ? { display: 'none' }
                : tabBarStyle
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
          tabBarBadge: cartCount > 0 ? cartCount : undefined,
          tabBarBadgeStyle: styles.badge
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileDrawer}
        options={{ headerShown: false }}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            if (navigation.isFocused()) {
              e.preventDefault()
              navigation.navigate('Profile', { screen: 'ProfileHome' })
            }
          },
        })}
      />
    </Tab.Navigator>
  )
}

export default AppNavigator

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 0,
    borderRadius: 20,
    marginHorizontal: 16,
    height: 64,
    paddingBottom: 8,
    paddingTop: 6,
    shadowColor: '#1B1B1F',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 12,
    position: 'absolute'
  },
  tabItem: {
    borderRadius: 16,
    paddingVertical: 6,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  iconWrap: {
    height: 32,
    width: 40,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapActive: {
    backgroundColor: '#FFF3ED',
  },
  badge: {
    backgroundColor: '#E4572E',
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
    minWidth: 16,
    height: 16,
    borderRadius: 8,
  },
})