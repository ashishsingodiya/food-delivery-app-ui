import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from '@react-navigation/drawer'
import React from 'react'

import {
  Alert,
  Image,
  Text,
  View,
} from 'react-native'

import HelpScreen from '../screens/drawer/HelpScreen'
import MyOrdersScreen from '../screens/drawer/MyOrdersScreen'
import SettingsScreen from '../screens/drawer/SettingsScreen'
import ProfileScreen from '../screens/profile/ProfileScreen'

import { useAuth } from '../context/AuthContext'

const Drawer = createDrawerNavigator()

const CustomDrawerContent = (props: any) => {
  const { logout } = useAuth()

  return (
    <DrawerContentScrollView {...props}>

      <View
        style={{
          padding: 20,
          alignItems: 'center',
        }}
      >
        <Image
          source={{
            uri: 'https://api.dicebear.com/9.x/initials/png?seed=as',
          }}
          style={{
            width: 80,
            height: 80,
            borderRadius: 40,
            marginBottom: 10,
          }}
        />

        <Text
          style={{
            fontSize: 18,
            fontWeight: 'bold',
          }}
        >
          Ashish
        </Text>

        <Text>
          hello@ashish.pro
        </Text>
      </View>

      <DrawerItemList {...props} />

      <DrawerItem
        label="Logout"
        onPress={() => {
          Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
              {
                text: 'Cancel',
                style: 'cancel',
              },
              {
                text: 'Logout',
                style: 'destructive',
                onPress: logout,
              },
            ]
          )
        }}
      />
    </DrawerContentScrollView>
  )
}

const ProfileDrawer = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => (
        <CustomDrawerContent {...props} />
      )}
    >
      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
      />

      <Drawer.Screen
        name="My Orders"
        component={MyOrdersScreen}
      />

      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
      />

      <Drawer.Screen
        name="Help"
        component={HelpScreen}
      />
    </Drawer.Navigator>
  )
}

export default ProfileDrawer