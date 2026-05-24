import Ionicons from '@expo/vector-icons/Ionicons'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const HomeHeader = () => {
    return (
        <View style={styles.container}>
            <View style={styles.topRow}>
                <View>
                    <Text style={styles.locationLabel}>Deliver to</Text>
                    <View style={styles.locationRow}>
                        <Ionicons name="location" size={16} color="#E4572E" />
                        <Text style={styles.locationText}>Malviya Nagar</Text>
                        <Ionicons name="chevron-down" size={16} color="#1B1B1F" />
                    </View>
                </View>
                <View style={styles.avatar}>
                    <Ionicons name="person" size={18} color="#1B1B1F" />
                </View>
            </View>
        </View>
    )
}

export default HomeHeader

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 8,
        backgroundColor: '#F9F6F1',
    },
    topRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    locationLabel: {
        color: '#7A7F87',
        fontSize: 12,
        letterSpacing: 0.4,
        textTransform: 'uppercase',
        fontWeight: '600',
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    locationText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1B1B1F',
    },
    avatar: {
        height: 36,
        width: 36,
        borderRadius: 18,
        backgroundColor: '#F1E6D8',
        alignItems: 'center',
        justifyContent: 'center',
    },
})
