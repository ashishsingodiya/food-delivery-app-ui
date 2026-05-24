import Ionicons from '@expo/vector-icons/Ionicons'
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
  StyleSheet,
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
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={styles.drawerContent}
    >
      <View style={styles.profileCard}>
        <Image
          source={require('../../assets/avatar.png')}
          style={styles.avatar}
        />
        <Text style={styles.name}>Ashish Singodiya</Text>
        <Text style={styles.email}>hello@ashish.pro</Text>
      </View>

      <View style={styles.sectionTitleRow}>
        <Text style={styles.sectionTitle}>Menu</Text>
      </View>

      <View style={styles.menuCard}>
        <DrawerItemList {...props} />
      </View>

      <View style={styles.footerCard}>
        <DrawerItem
          label="Logout"
          labelStyle={styles.logoutLabel}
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
      </View>
    </DrawerContentScrollView>
  )
}

const ProfileDrawer = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => (
        <CustomDrawerContent {...props} />
      )}
      screenOptions={({ route }) => {
        let iconName: any

        if (route.name === 'ProfileHome') {
          iconName = 'person-outline'
        } else if (route.name === 'My Orders') {
          iconName = 'receipt-outline'
        } else if (route.name === 'Settings') {
          iconName = 'settings-outline'
        } else if (route.name === 'Help') {
          iconName = 'help-circle-outline'
        }

        return {
          headerShown: false,
          drawerPosition: 'right',
          drawerStyle: styles.drawerStyle,
          drawerActiveTintColor: '#E4572E',
          drawerInactiveTintColor: '#1B1B1F',
          drawerActiveBackgroundColor: '#FDE7DC',
          drawerLabelStyle: styles.drawerLabel,
          drawerItemStyle: styles.drawerItem,
          drawerIcon: ({ color, size }) => (
            <Ionicons name={iconName} size={size} color={color} />
          ),
        }
      }}
    >
      <Drawer.Screen
        name="ProfileHome"
        component={ProfileScreen}
        options={{ title: 'Profile' }}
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

const styles = StyleSheet.create({
  drawerStyle: {
    backgroundColor: '#F9F6F1',
    paddingTop: 8,
    width: 300,
  },
  drawerContent: {
    paddingBottom: 24,
  },
  profileCard: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EFE3D6',
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B1B1F',
  },
  email: {
    fontSize: 12,
    color: '#6B6F76',
    marginTop: 4,
  },
  sectionTitleRow: {
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B6F76',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  menuCard: {
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EFE3D6',
    paddingVertical: 6,
  },
  drawerItem: {
    borderRadius: 12,
    marginHorizontal: 8,
  },
  drawerLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  footerCard: {
    marginHorizontal: 16,
    marginTop: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F2C9BC',
  },
  logoutLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#E4572E',
  },
})