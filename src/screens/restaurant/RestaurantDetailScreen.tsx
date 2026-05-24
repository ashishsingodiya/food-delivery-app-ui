import Ionicons from '@expo/vector-icons/Ionicons'
import { useNavigation } from '@react-navigation/native'
import {
  Image,
  Pressable,
  SectionList,
  StyleSheet,
  Text,
  View,
} from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import { useCart } from '../../context/CartContext'
import { restaurants } from '../../data/restaurants'

const RestaurantDetailScreen = ({ route }: any) => {
  const { id } = route.params || {}
  const restaurant = restaurants.find((r) => r.id === id)

  const navigation = useNavigation<any>()
  const insets = useSafeAreaInsets()
  const { cartItems, addToCart, decrementItem } = useCart()

  if (!restaurant) {
    return (
      <SafeAreaView style={styles.fallback}>
        <Text style={styles.fallbackTitle}>Restaurant not found</Text>
        <Pressable style={styles.backAction} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={18} color="#FFFFFF" />
          <Text style={styles.backActionText}>Go back</Text>
        </Pressable>
      </SafeAreaView>
    )
  }

  const vegItems = restaurant.menuItems.filter((item) => item.isVeg)
  const nonVegItems = restaurant.menuItems.filter((item) => !item.isVeg)

  const sections = [
    { title: 'Recommended', data: restaurant.menuItems.slice(0, 3) },
    { title: 'Veg picks', data: vegItems },
    { title: 'Non-veg picks', data: nonVegItems },
  ].filter((section) => section.data.length > 0)

  const minPrice = Math.min(...restaurant.menuItems.map((item) => item.price))

  return (
    <SafeAreaView style={styles.container}>
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={[styles.content, { paddingBottom: 120 + insets.bottom }]}
        ListHeaderComponent={
          <View>
            <View style={styles.hero}>
              <Image source={{ uri: restaurant.images[0] }} style={styles.heroImage} />
              <View style={styles.heroShade} />
              <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
                <Ionicons name="chevron-back" size={20} color="#1B1B1F" />
              </Pressable>
              <Pressable style={styles.shareButton}>
                <Ionicons name="share-social" size={18} color="#1B1B1F" />
              </Pressable>
              <View style={styles.heroContent}>
                <Text style={styles.heroTitle}>{restaurant.name}</Text>
                <Text style={styles.heroSubtitle}>
                  {restaurant.cuisine} • {restaurant.address}
                </Text>
                <View style={styles.infoRow}>
                  <View style={styles.infoPillDark}>
                    <Ionicons name="star" size={12} color="#F4C430" />
                    <Text style={styles.infoTextDark}>{restaurant.rating.toFixed(1)}</Text>
                  </View>
                  <View style={styles.infoPillLight}>
                    <Ionicons name="time" size={12} color="#1B1B1F" />
                    <Text style={styles.infoText}>{restaurant.deliveryTime}</Text>
                  </View>
                  <View style={styles.infoPillLight}>
                    <Ionicons name="cash" size={12} color="#1B1B1F" />
                    <Text style={styles.infoText}>Rs {restaurant.deliveryFee} delivery</Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Menu highlights</Text>
              <Text style={styles.sectionSubtitle}>Handpicked favorites from the kitchen</Text>
            </View>
          </View>
        }
        renderSectionHeader={({ section }) => (
          <View style={styles.menuHeader}>
            <Text style={styles.menuTitle}>{section.title}</Text>
            <Text style={styles.menuCount}>{section.data.length} items</Text>
          </View>
        )}
        renderItem={({ item }) => {
          const quantity = cartItems.find((cartItem) => cartItem.id === item.id)?.quantity || 0

          return (
            <View style={styles.menuCard}>
              <Image source={{ uri: item.images[0] }} style={styles.menuImage} />
              <View style={styles.menuBody}>
                <View style={styles.menuTopRow}>
                  <View style={styles.vegDot}>
                    <View
                      style={[
                        styles.vegInner,
                        { backgroundColor: item.isVeg ? '#2E7D32' : '#C62828' },
                      ]}
                    />
                  </View>
                  <Text style={styles.menuRating}>
                    <Ionicons name="star" size={12} color="#F4C430" />
                    {' '}
                    {item.rating.toFixed(1)}
                  </Text>
                </View>
                <Text style={styles.menuName}>{item.name}</Text>
                <Text style={styles.menuDescription}>{item.description}</Text>
                <View style={styles.menuFooter}>
                  <Text style={styles.menuPrice}>Rs {item.price}</Text>
                  {quantity === 0 ? (
                    <Pressable
                      style={styles.addButton}
                      onPress={() =>
                        addToCart({
                          id: item.id,
                          restaurantId: restaurant.id,
                          name: item.name,
                          price: item.price,
                          isVeg: item.isVeg,
                          image: item.images[0],
                        })
                      }
                    >
                      <Text style={styles.addButtonText}>Add</Text>
                      <Ionicons name="add" size={16} color="#FFFFFF" />
                    </Pressable>
                  ) : (
                    <View style={styles.qtyControl}>
                      <Pressable
                        style={styles.qtyButton}
                        onPress={() => decrementItem(item.id)}
                      >
                        <Ionicons name="remove" size={14} color="#FFFFFF" />
                      </Pressable>
                      <Text style={styles.qtyValue}>{quantity}</Text>
                      <Pressable
                        style={styles.qtyButton}
                        onPress={() =>
                          addToCart({
                            id: item.id,
                            restaurantId: restaurant.id,
                            name: item.name,
                            price: item.price,
                            isVeg: item.isVeg,
                            image: item.images[0],
                          })
                        }
                      >
                        <Ionicons name="add" size={14} color="#FFFFFF" />
                      </Pressable>
                    </View>
                  )}
                </View>
              </View>
            </View>
          )
        }}
      />

      <View style={[styles.ctaBar, { bottom: 16 + insets.bottom }]}>
        <View>
          <Text style={styles.ctaTitle}>Ready to order?</Text>
          <Text style={styles.ctaSubtitle}>Starting from Rs {minPrice}</Text>
        </View>
        <Pressable style={styles.ctaButton} onPress={() => navigation.navigate('Cart')}>
          <Text style={styles.ctaButtonText}>View cart</Text>
          <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
        </Pressable>
      </View>
    </SafeAreaView>
  )
}

export default RestaurantDetailScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F6F1',
  },
  content: {
    paddingBottom: 120,
  },
  hero: {
    height: 300,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: 'hidden',
    marginBottom: 16,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroShade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
  },
  heroContent: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 18,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
  },
  heroSubtitle: {
    color: '#EDEDED',
    marginTop: 6,
    fontSize: 13,
  },
  backButton: {
    position: 'absolute',
    top: 16,
    left: 16,
    height: 36,
    width: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    height: 36,
    width: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  infoPillDark: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: '#1B1B1F',
  },
  infoTextDark: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  infoPillLight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: '#F3EEE7',
  },
  infoText: {
    color: '#1B1B1F',
    fontSize: 12,
    fontWeight: '600',
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1B1B1F',
  },
  sectionSubtitle: {
    marginTop: 4,
    fontSize: 13,
    color: '#6B6F76',
  },
  menuHeader: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B1B1F',
  },
  menuCount: {
    fontSize: 12,
    color: '#6B6F76',
  },
  menuCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
    height: 140
  },
  menuImage: {
    width: 110,
    height: 140,
    resizeMode: "cover"
  },
  menuBody: {
    flex: 1,
    padding: 12,
  },
  menuTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  vegDot: {
    height: 16,
    width: 16,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#B0B0B0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  vegInner: {
    height: 8,
    width: 8,
    borderRadius: 4,
  },
  menuRating: {
    fontSize: 12,
    color: '#6B6F76',
  },
  menuName: {
    marginTop: 6,
    fontSize: 15,
    fontWeight: '700',
    color: '#1B1B1F',
  },
  menuDescription: {
    marginTop: 4,
    fontSize: 12,
    color: '#6B6F76',
  },
  menuFooter: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1B1B1F',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: '#E4572E',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  qtyControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#1B1B1F',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  qtyButton: {
    height: 22,
    width: 22,
    borderRadius: 11,
    backgroundColor: '#E4572E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyValue: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    minWidth: 16,
    textAlign: 'center',
  },
  ctaBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 18,
    backgroundColor: '#1B1B1F',
  },
  ctaTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  ctaSubtitle: {
    color: '#C9CBD1',
    fontSize: 12,
    marginTop: 2,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#E4572E',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
  },
  ctaButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  fallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F9F6F1',
    paddingHorizontal: 24,
  },
  fallbackTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1B1B1F',
    marginBottom: 16,
  },
  backAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: '#E4572E',
  },
  backActionText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
})