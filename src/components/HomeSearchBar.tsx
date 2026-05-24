import Ionicons from '@expo/vector-icons/Ionicons'
import React from 'react'
import { Pressable, StyleSheet, Text } from 'react-native'

type HomeSearchBarProps = {
    onPress?: () => void
}

const HomeSearchBar = ({ onPress }: HomeSearchBarProps) => {
    return (
        <Pressable style={styles.searchBar} onPress={onPress}>
            <Ionicons name="search" size={18} color="#7A7F87" />
            <Text style={styles.searchText}>Search for restaurants or dishes</Text>
        </Pressable>
    )
}

export default HomeSearchBar

const styles = StyleSheet.create({
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        paddingHorizontal: 12,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: '#EEE2D4',
    },
    searchText: {
        color: '#7A7F87',
        fontSize: 14,
        fontWeight: '500',
    },
})
