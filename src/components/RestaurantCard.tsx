import Ionicons from '@expo/vector-icons/Ionicons'
import React from 'react'
import { Image, Pressable, StyleSheet, Text, View } from 'react-native'

export type Restaurant = {
    id: string
    name: string
    cuisine: string
    rating: number
    deliveryTime: string
    deliveryFee: number
    address: string
    images: string[]
}

type RestaurantCardProps = {
    item: Restaurant
    onPress?: () => void
}

const RestaurantCard = ({ item, onPress }: RestaurantCardProps) => {
    return (
        <Pressable style={styles.card} onPress={onPress}>
            <Image source={{ uri: item.images[0] }} style={styles.image} />
            <View style={styles.body}>
                <View style={styles.titleRow}>
                    <Text style={styles.name}>{item.name}</Text>
                    <View style={styles.rating}>
                        <Ionicons name="star" size={12} color="#F4C430" />
                        <Text style={styles.ratingText}>{item.rating.toFixed(1)}</Text>
                    </View>
                </View>
                <Text style={styles.meta}>{item.cuisine} • {item.address}</Text>
                <View style={styles.infoRow}>
                    <View style={styles.infoPill}>
                        <Ionicons name="time" size={12} color="#1B1B1F" />
                        <Text style={styles.infoText}>{item.deliveryTime}</Text>
                    </View>
                    <View style={styles.infoPill}>
                        <Ionicons name="cash" size={12} color="#1B1B1F" />
                        <Text style={styles.infoText}>Rs {item.deliveryFee} delivery</Text>
                    </View>
                </View>
            </View>
        </Pressable>
    )
}

export default RestaurantCard

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        marginHorizontal: 16,
        marginBottom: 16,
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.08,
        shadowRadius: 14,
        elevation: 4,
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: 160,
    },
    body: {
        padding: 14,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    name: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1B1B1F',
        flex: 1,
        paddingRight: 8,
    },
    rating: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1B1B1F',
        borderRadius: 12,
        paddingHorizontal: 8,
        paddingVertical: 4,
        gap: 4,
    },
    ratingText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '700',
    },
    meta: {
        color: '#6B6F76',
        fontSize: 12,
    },
    infoRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginTop: 10,
    },
    infoPill: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#F3EEE7',
        borderRadius: 12,
        paddingHorizontal: 8,
        paddingVertical: 6,
    },
    infoText: {
        color: '#1B1B1F',
        fontSize: 12,
        fontWeight: '600',
    },
})
