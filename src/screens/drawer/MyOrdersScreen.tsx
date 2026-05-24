import Ionicons from '@expo/vector-icons/Ionicons'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import React from 'react'
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import { myOrders } from '../../data/myOrders'

const MyOrdersScreen = () => {
  const navigation = useNavigation()
  const insets = useSafeAreaInsets()
  const tabBarOffset = insets.bottom + 80
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My orders</Text>
        <Pressable
          style={styles.iconButton}
          onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        >
          <Ionicons name="menu" size={18} color="#1B1B1F" />
        </Pressable>
      </View>

      <FlatList
        data={myOrders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.list, { paddingBottom: 120 + tabBarOffset }]}
        ListHeaderComponent={
          <Text style={styles.sectionTitle}>Past orders</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.orderCard}>
            <Image source={{ uri: item.image }} style={styles.orderImage} />
            <View style={styles.orderBody}>
              <View style={styles.orderHeader}>
                <Text style={styles.orderName}>{item.name}</Text>
                <View
                  style={[
                    styles.statusPill,
                    item.status === 'Cancelled' && styles.statusPillMuted,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      item.status === 'Cancelled' && styles.statusTextMuted,
                    ]}
                  >
                    {item.status}
                  </Text>
                </View>
              </View>
              <Text style={styles.orderMeta}>{item.items}</Text>
              <View style={styles.orderFooter}>
                <Text style={styles.orderDate}>{item.date}</Text>
                <View style={styles.orderActions}>
                  <Pressable style={styles.secondaryGhost}>
                    <Text style={styles.secondaryGhostText}>Receipt</Text>
                  </Pressable>
                  <Pressable style={styles.primaryButton}>
                    <Text style={styles.primaryButtonText}>Reorder</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  )
}

export default MyOrdersScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F6F1',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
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
  list: {
    paddingHorizontal: 16,
    paddingBottom: 120,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B1B1F',
    marginBottom: 12,
  },
  orderCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
    minHeight: 140,
  },
  orderImage: {
    width: 120,
    resizeMode: "cover",
  },
  orderBody: {
    flex: 1,
    padding: 12,
  },
  orderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  orderName: {
    flex: 1,
    paddingRight: 8,
    fontSize: 15,
    fontWeight: '700',
    color: '#1B1B1F',
  },
  orderMeta: {
    marginTop: 6,
    fontSize: 12,
    color: '#6B6F76',
  },
  orderFooter: {
    marginTop: 10,
  },
  orderDate: {
    fontSize: 12,
    color: '#6B6F76',
  },
  orderActions: {
    marginTop: 10,
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  statusPill: {
    backgroundColor: '#1B1B1F',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  statusPillMuted: {
    backgroundColor: '#F3EEE7',
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  statusTextMuted: {
    color: '#1B1B1F',
  },
  primaryButton: {
    backgroundColor: '#E4572E',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  secondaryGhost: {
    borderWidth: 1,
    borderColor: '#E4572E',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  secondaryGhostText: {
    color: '#E4572E',
    fontSize: 12,
    fontWeight: '700',
  },
})