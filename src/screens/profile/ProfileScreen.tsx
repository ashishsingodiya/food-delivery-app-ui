import Ionicons from '@expo/vector-icons/Ionicons'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import React from 'react'
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import {
  profileAccountItems,
  profileMoreItems,
  profileQuickActions,
  profileStats,
  profileUser,
} from '../../data/profile'

const ProfileScreen = () => {
  const navigation = useNavigation()
  const insets = useSafeAreaInsets()
  const tabBarOffset = insets.bottom + 80

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: 40 + tabBarOffset }]}
      >
        <View style={styles.topBar}>
          <Text style={styles.topTitle}>Profile</Text>
          <Pressable
            style={styles.iconButton}
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
          >
            <Ionicons name="menu" size={18} color="#1B1B1F" />
          </Pressable>
        </View>
        <View style={styles.header}>
          <View style={styles.avatarWrap}>
            <Image
              source={require('../../../assets/avatar.png')}
              style={styles.avatar}
            />
            <Pressable style={styles.editBadge}>
              <Ionicons name="pencil" size={12} color="#FFFFFF" />
            </Pressable>
          </View>
          <Text style={styles.name}>{profileUser.name}</Text>
          <Text style={styles.email}>{profileUser.email}</Text>
        </View>

        <View style={styles.statsRow}>
          {profileStats.map((stat) => (
            <View key={stat.label} style={styles.statCard}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Quick actions</Text>
        <View style={styles.actionRow}>
          {profileQuickActions.map((item) => (
            <Pressable key={item.label} style={styles.actionCard}>
              <Ionicons name={item.icon as any} size={18} color="#E4572E" />
              <Text style={styles.actionText}>{item.label}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.listCard}>
          {profileAccountItems.map((item, index) => (
            <View
              key={item.label}
              style={[styles.listRow, index === profileAccountItems.length - 1 && styles.listRowLast]}
            >
              <View style={styles.listRowLeft}>
                <Ionicons name={item.icon as any} size={18} color="#1B1B1F" />
                <Text style={styles.listRowText}>{item.label}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#9B9EA6" />
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>More</Text>
        <View style={styles.listCard}>
          {profileMoreItems.map((item, index) => (
            <View
              key={item.label}
              style={[styles.listRow, index === profileMoreItems.length - 1 && styles.listRowLast]}
            >
              <View style={styles.listRowLeft}>
                <Ionicons name={item.icon as any} size={18} color="#1B1B1F" />
                <Text style={styles.listRowText}>{item.label}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#9B9EA6" />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default ProfileScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F6F1',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  topBar: {
    marginTop: 8,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topTitle: {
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
  header: {
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 20,
  },
  avatarWrap: {
    position: 'relative',
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  editBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    height: 26,
    width: 26,
    borderRadius: 13,
    backgroundColor: '#E4572E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1B1B1F',
    marginTop: 10,
  },
  email: {
    fontSize: 13,
    color: '#6B6F76',
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 22,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EFE3D6',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1B1B1F',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B6F76',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B1B1F',
    marginBottom: 12,
  },
  actionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  actionCard: {
    width: '47%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EFE3D6',
    gap: 8,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1B1B1F',
  },
  listCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EFE3D6',
    marginBottom: 20,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1E6D8',
  },
  listRowLast: {
    borderBottomWidth: 0,
  },
  listRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  listRowText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1B1B1F',
  },
})