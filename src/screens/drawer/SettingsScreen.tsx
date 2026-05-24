import Ionicons from '@expo/vector-icons/Ionicons'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import React from 'react'
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import { settingsAccountItems, settingsSupportItems } from '../../data/settings'

const SettingsScreen = () => {
  const navigation = useNavigation()
  const insets = useSafeAreaInsets()
  const tabBarOffset = insets.bottom + 80
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true)
  const [promoEnabled, setPromoEnabled] = React.useState(false)
  const [locationEnabled, setLocationEnabled] = React.useState(true)

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: 40 + tabBarOffset }]}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
          <Pressable
            style={styles.iconButton}
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
          >
            <Ionicons name="menu" size={18} color="#1B1B1F" />
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons name="notifications" size={18} color="#1B1B1F" />
              <Text style={styles.rowText}>Notifications</Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#E5E0D8', true: '#E4572E' }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons name="pricetag" size={18} color="#1B1B1F" />
              <Text style={styles.rowText}>Promotions & offers</Text>
            </View>
            <Switch
              value={promoEnabled}
              onValueChange={setPromoEnabled}
              trackColor={{ false: '#E5E0D8', true: '#E4572E' }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={[styles.row, styles.rowLast]}>
            <View style={styles.rowLeft}>
              <Ionicons name="location" size={18} color="#1B1B1F" />
              <Text style={styles.rowText}>Location access</Text>
            </View>
            <Switch
              value={locationEnabled}
              onValueChange={setLocationEnabled}
              trackColor={{ false: '#E5E0D8', true: '#E4572E' }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.card}>
          {settingsAccountItems.map((item, index) => (
            <View
              key={item.label}
              style={[styles.row, index === settingsAccountItems.length - 1 && styles.rowLast]}
            >
              <View style={styles.rowLeft}>
                <Ionicons name={item.icon as any} size={18} color="#1B1B1F" />
                <Text style={styles.rowText}>{item.label}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#9B9EA6" />
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Support</Text>
        <View style={styles.card}>
          {settingsSupportItems.map((item, index) => (
            <View
              key={item.label}
              style={[styles.row, index === settingsSupportItems.length - 1 && styles.rowLast]}
            >
              <View style={styles.rowLeft}>
                <Ionicons name={item.icon as any} size={18} color="#1B1B1F" />
                <Text style={styles.rowText}>{item.label}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#9B9EA6" />
            </View>
          ))}
        </View>

        <Pressable style={styles.logoutButton}>
          <Ionicons name="log-out" size={18} color="#E4572E" />
          <Text style={styles.logoutText}>Log out</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  )
}

export default SettingsScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F6F1',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  header: {
    marginTop: 12,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1B1B1F',
  },
  iconButton: {
    height: 36,
    width: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B1B1F',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EFE3D6',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1E6D8',
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  rowText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1B1B1F',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#F2C9BC',
  },
  logoutText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#E4572E',
  },
})