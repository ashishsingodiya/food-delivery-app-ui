import Ionicons from '@expo/vector-icons/Ionicons'
import { useNavigation } from '@react-navigation/native'
import React from 'react'
import { Animated, FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import { useCart } from '../../context/CartContext'
import { activeOrders, recentOrders } from '../../data/orders'

const OrdersScreen = () => {
  const navigation = useNavigation<any>()
  const { cartItems } = useCart()
  const insets = useSafeAreaInsets()
  const tabBarOffset = 64 + insets.bottom + 16
  const pulse = React.useRef(new Animated.Value(0)).current
  const hasActive = activeOrders.length > 0
  const hasCart = cartItems.length > 0
  const cartCount = cartItems.reduce((sum: number, item: any) => sum + item.quantity, 0)
  const cartTotal = cartItems.reduce(
    (sum: number, item: any) => sum + (item.price || 0) * item.quantity,
    0
  )

  React.useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    )
    loop.start()

    return () => loop.stop()
  }, [pulse])

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Your orders</Text>
        <Pressable style={styles.iconButton}>
          <Ionicons name="receipt-outline" size={18} color="#1B1B1F" />
        </Pressable>
      </View>

      {!hasActive ? (
        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <Ionicons name="fast-food" size={32} color="#E4572E" />
          </View>
          <Text style={styles.emptyTitle}>No active orders</Text>
          <Text style={styles.emptySubtitle}>
            Your live orders will appear here once you place them.
          </Text>
          <Pressable style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Explore restaurants</Text>
            <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={activeOrders}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[styles.list, { paddingBottom: 180 + tabBarOffset }]}
          ListHeaderComponent={
            <View>
              <Text style={styles.sectionTitle}>Active orders</Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.heroCard}>
              <View style={styles.heroMedia}>
                <Image
                  source={require('../../../assets/active-order-map.jpeg')}
                  style={styles.heroMap}
                />
                <View style={styles.heroOverlay} />
                <View style={styles.heroTopRow}>
                  <View>
                    <Text style={styles.heroTitle}>{item.name}</Text>
                    <Text style={styles.heroSub}>{item.items}</Text>
                  </View>
                  <View style={styles.etaChip}>
                    <Ionicons name="time" size={12} color="#1B1B1F" />
                    <Text style={styles.etaChipText}>{item.eta}</Text>
                  </View>
                </View>

                <View style={styles.riderRow}>
                  <Image
                    source={{ uri: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39' }}
                    style={styles.riderAvatar}
                  />
                  <View style={styles.riderInfo}>
                    <Text style={styles.riderName}>Rider: {item.rider}</Text>
                    <Text style={styles.riderMeta}>{item.distance}</Text>
                  </View>
                  <Pressable style={styles.trackButton}>
                    <Text style={styles.trackButtonText}>Track</Text>
                  </Pressable>
                </View>
              </View>

              <View style={styles.timelineRow}>
                {['Confirmed', 'Picked up', 'On the way'].map((step, index) => (
                  <View key={step} style={styles.timelineItem}>
                    <View
                      style={[
                        styles.timelineDot,
                        index < 2 && styles.timelineDotComplete,
                        index === 2 && styles.timelineDotActive,
                      ]}
                    />
                    <Text
                      style={[
                        styles.timelineText,
                        index < 2 && styles.timelineTextComplete,
                        index === 2 && styles.timelineTextActive,
                      ]}
                    >
                      {step}
                    </Text>
                    {index < 2 && (
                      <View
                        style={[
                          styles.timelineLine,
                          index < 2 && styles.timelineLineComplete,
                        ]}
                      />
                    )}
                  </View>
                ))}
              </View>

              <View style={styles.liveStrip}>
                <View style={styles.liveDotWrap}>
                  <Animated.View
                    style={[
                      styles.pulseDot,
                      {
                        transform: [
                          {
                            scale: pulse.interpolate({
                              inputRange: [0, 1],
                              outputRange: [1, 1.6],
                            }),
                          },
                        ],
                        opacity: pulse.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0.6, 0.1],
                        }),
                      },
                    ]}
                  />
                  <View style={styles.liveDot} />
                </View>
                <Text style={styles.liveText}>Rider near you</Text>
              </View>
            </View>
          )}
          ListFooterComponent={
            <View>
              {recentOrders.length > 0 && (
                <View style={styles.recentSection}>
                  <View style={styles.recentHeader}>
                    <Text style={styles.sectionTitle}>Recent orders</Text>
                    <Pressable
                      style={styles.secondaryGhost}
                      onPress={() =>
                        navigation.navigate('Profile', { screen: 'My Orders' })
                      }
                    >
                      <Text style={styles.secondaryGhostText}>View all</Text>
                    </Pressable>
                  </View>
                  {recentOrders.map((order) => (
                    <View key={order.id} style={styles.recentCard}>
                      <Image source={{ uri: order.image }} style={styles.recentImage} />
                      <View style={styles.recentBody}>
                        <Text style={styles.cardTitle}>{order.name}</Text>
                        <Text style={styles.cardMeta}>{order.items}</Text>
                        <Text style={styles.cardSubtext}>{order.date}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              )}
            </View>
          }
        />
      )}

      {hasCart && (
        <View style={[styles.cartCta, { bottom: tabBarOffset }]}>
          <View>
            <Text style={styles.cartCtaText}>Cart: {cartCount} items</Text>
            <Text style={styles.cartCtaSub}>Rs {cartTotal}</Text>
          </View>
          <Pressable
            style={styles.cartCtaButton}
            onPress={() => navigation.navigate('HomeTab', { screen: 'Cart' })}
          >
            <Text style={styles.cartCtaButtonText}>Complete order</Text>
            <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  )
}

export default OrdersScreen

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
    marginTop: 8,
    marginBottom: 12,
  },
  activeCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  activeImage: {
    width: 110,
    height: 110,
  },
  activeBody: {
    flex: 1,
    padding: 12,
  },
  activeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardTitle: {
    flex: 1,
    paddingRight: 8,
    fontSize: 15,
    fontWeight: '700',
    color: '#1B1B1F',
  },
  cardMeta: {
    marginTop: 6,
    fontSize: 12,
    color: '#6B6F76',
  },
  cardSubtext: {
    marginTop: 4,
    fontSize: 12,
    color: '#6B6F76',
  },
  statusPill: {
    backgroundColor: '#1B1B1F',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  activeFooter: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  etaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F3EEE7',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  etaText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1B1B1F',
  },
  trackButton: {
    backgroundColor: '#E4572E',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  trackButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  heroCard: {
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EFE3D6',
    marginBottom: 12,
  },
  heroMedia: {
    height: 200,
  },
  heroMap: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  heroTopRow: {
    position: 'absolute',
    left: 16,
    right: 16,
    top: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  heroSub: {
    color: '#F1F1F1',
    fontSize: 12,
    marginTop: 4,
  },
  etaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  etaChipText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1B1B1F',
  },
  riderRow: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  riderAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  riderInfo: {
    flex: 1,
  },
  riderName: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  riderMeta: {
    color: '#F1F1F1',
    fontSize: 11,
    marginTop: 2,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  timelineItem: {
    flex: 1,
    alignItems: 'center',
  },
  timelineDot: {
    height: 8,
    width: 8,
    borderRadius: 4,
    backgroundColor: '#C9CBD1',
    marginBottom: 6,
  },
  timelineDotComplete: {
    backgroundColor: '#D7B9A8',
  },
  timelineDotActive: {
    backgroundColor: '#E4572E',
  },
  timelineText: {
    fontSize: 10,
    color: '#9B9EA6',
    textAlign: 'center',
  },
  timelineTextComplete: {
    color: '#6B6F76',
    fontWeight: '600',
  },
  timelineTextActive: {
    color: '#1B1B1F',
    fontWeight: '700',
  },
  timelineLine: {
    position: 'absolute',
    top: 8,
    right: -20,
    width: 40,
    height: 1,
    backgroundColor: '#E5E0D8',
  },
  timelineLineComplete: {
    backgroundColor: '#D7B9A8',
  },
  liveStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#1B1B1F',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  liveDotWrap: {
    width: 12,
    height: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveDot: {
    height: 8,
    width: 8,
    borderRadius: 4,
    backgroundColor: '#E4572E',
  },
  pulseDot: {
    position: 'absolute',
    height: 12,
    width: 12,
    borderRadius: 6,
    backgroundColor: '#E4572E',
  },
  liveText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  secondaryGhost: {
    borderWidth: 1,
    borderColor: '#E4572E',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  secondaryGhostText: {
    color: '#E4572E',
    fontSize: 12,
    fontWeight: '700',
  },
  recentSection: {
    marginTop: 4,
  },
  recentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    marginBottom: 12,
  },
  recentCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EFE3D6',
  },
  recentImage: {
    width: 88,
    height: 88,
  },
  recentBody: {
    flex: 1,
    padding: 12,
  },
  cartCta: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    backgroundColor: '#1B1B1F',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cartCtaText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  cartCtaSub: {
    color: '#C9CBD1',
    fontSize: 12,
    marginTop: 2,
  },
  cartCtaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#E4572E',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  cartCtaButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  emptyIcon: {
    height: 64,
    width: 64,
    borderRadius: 32,
    backgroundColor: '#F3EEE7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1B1B1F',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#6B6F76',
    textAlign: 'center',
    marginBottom: 20,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#E4572E',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 14,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
})