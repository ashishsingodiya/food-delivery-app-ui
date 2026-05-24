import Ionicons from '@expo/vector-icons/Ionicons'
import { useNavigation } from '@react-navigation/native'
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import { useCart } from '../../context/CartContext'
import { cartDeliveryAddress } from '../../data/cart'

const CartScreen = () => {
  const navigation = useNavigation<any>()
  const { cartItems, addToCart, decrementItem, removeFromCart } = useCart()
  const insets = useSafeAreaInsets()

  const subtotal = cartItems.reduce(
    (sum: number, item: any) => sum + (item.price || 0) * item.quantity,
    0
  )
  const deliveryFee = cartItems.length > 0 ? 30 : 0
  const taxes = cartItems.length > 0 ? Math.round(subtotal * 0.05) : 0
  const total = subtotal + deliveryFee + taxes

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.iconButton} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={18} color="#1B1B1F" />
        </Pressable>
        <Text style={styles.headerTitle}>Your cart</Text>
        <Pressable style={styles.iconButton}>
          <Ionicons name="help-circle-outline" size={18} color="#1B1B1F" />
        </Pressable>
      </View>

      {cartItems.length === 0 ? (
        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <Ionicons name="bag-handle" size={32} color="#E4572E" />
          </View>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>
            Add something tasty and it will show up here.
          </Text>
          <Pressable style={styles.primaryButton} onPress={() => navigation.goBack()}>
            <Text style={styles.primaryButtonText}>Browse restaurants</Text>
            <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={cartItems}
          keyExtractor={(item: any) => item.id}
          contentContainerStyle={[styles.list, { paddingBottom: 160 + insets.bottom }]}
          ListHeaderComponent={
            <View>
              <View style={styles.addressCard}>
                <View style={styles.addressRow}>
                  <Ionicons name="location" size={16} color="#E4572E" />
                  <Text style={styles.addressTitle}>Delivering to</Text>
                </View>
                <Text style={styles.addressText}>{cartDeliveryAddress}</Text>
                <Pressable style={styles.changeButton}>
                  <Text style={styles.changeButtonText}>Change</Text>
                </Pressable>
              </View>

              <Text style={styles.sectionTitle}>Items</Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.itemCard}>
              <Image
                source={{ uri: item.image || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836' }}
                style={styles.itemImage}
              />
              <View style={styles.itemBody}>
                <Text style={styles.itemName}>{item.name}</Text>
                <View style={styles.itemFooter}>
                  <Text style={styles.itemPrice}>Rs {item.price}</Text>
                  <View style={styles.vegDot}>
                    <View
                      style={[
                        styles.vegInner,
                        { backgroundColor: item.isVeg ? '#2E7D32' : '#C62828' },
                      ]}
                    />
                  </View>
                  <View style={styles.qtyControl}>
                    <Pressable
                      style={styles.qtyButton}
                      onPress={() => decrementItem(item.id)}
                    >
                      <Ionicons name="remove" size={14} color="#FFFFFF" />
                    </Pressable>
                    <Text style={styles.qtyValue}>{item.quantity}</Text>
                    <Pressable
                      style={styles.qtyButton}
                      onPress={() =>
                        addToCart({
                          id: item.id,
                          restaurantId: item.restaurantId,
                          name: item.name,
                          price: item.price,
                          isVeg: item.isVeg,
                          image: item.image,
                        })
                      }
                    >
                      <Ionicons name="add" size={14} color="#FFFFFF" />
                    </Pressable>
                  </View>
                </View>
                <Pressable
                  style={styles.removeButton}
                  onPress={() => removeFromCart(item.id)}
                >
                  <Ionicons name="trash" size={14} color="#FFFFFF" />
                  <Text style={styles.removeButtonText}>Remove</Text>
                </Pressable>
              </View>
            </View>
          )}
          ListFooterComponent={
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Bill summary</Text>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Subtotal</Text>
                <Text style={styles.summaryValue}>Rs {subtotal}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Delivery fee</Text>
                <Text style={styles.summaryValue}>Rs {deliveryFee}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Taxes & charges</Text>
                <Text style={styles.summaryValue}>Rs {taxes}</Text>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryTotal}>Total</Text>
                <Text style={styles.summaryTotal}>Rs {total}</Text>
              </View>
            </View>
          }
        />
      )}

      {cartItems.length > 0 && (
        <View style={[styles.ctaBar, { bottom: 16 + insets.bottom }]}>
          <View>
            <Text style={styles.ctaTitle}>Total payable</Text>
            <Text style={styles.ctaSubtitle}>Rs {total}</Text>
          </View>
          <Pressable style={styles.ctaButton}>
            <Text style={styles.ctaButtonText}>Place order</Text>
            <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  )
}

export default CartScreen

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
  headerTitle: {
    fontSize: 18,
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
    paddingBottom: 160,
    gap: 12,
  },
  addressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#EFE3D6',
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  addressTitle: {
    fontSize: 12,
    color: '#6B6F76',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  addressText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1B1B1F',
  },
  changeButton: {
    alignSelf: 'flex-start',
    marginTop: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: '#F3EEE7',
  },
  changeButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1B1B1F',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B1B1F',
    marginBottom: 8,
  },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
    height: 120
  },
  itemImage: {
    width: 100,
    height: 120,
    resizeMode: "cover"

  },
  itemBody: {
    flex: 1,
    padding: 12,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1B1B1F',
  },
  itemMeta: {
    marginTop: 4,
    fontSize: 12,
    color: '#6B6F76',
  },
  itemFooter: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  qtyControl: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: "center",
    gap: 10,
    backgroundColor: '#1B1B1F',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    width: 100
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
  itemPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1B1B1F',
  },
  removeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: "center",
    alignSelf: "flex-end",
    gap: 6,
    marginTop: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: '#E4572E',
    width: 100,
  },
  removeButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  summaryCard: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EFE3D6',
  },
  summaryTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1B1B1F',
    marginBottom: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#6B6F76',
  },
  summaryValue: {
    fontSize: 12,
    color: '#1B1B1F',
    fontWeight: '600',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: '#EFE3D6',
    marginVertical: 8,
  },
  summaryTotal: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1B1B1F',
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
    color: '#C9CBD1',
    fontSize: 12,
  },
  ctaSubtitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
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
})