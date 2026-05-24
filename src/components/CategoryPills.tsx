import Ionicons from '@expo/vector-icons/Ionicons'
import React from 'react'
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'

type Category = {
    id: string
    label: string
    icon: keyof typeof Ionicons.glyphMap
    color: string
}

type CategoryPillsProps = {
    categories: Category[]
}

const CategoryPills = ({ categories }: CategoryPillsProps) => {
    return (
        <FlatList
            data={categories}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
                <Pressable style={styles.pill}>
                    <View style={[styles.iconWrap, { backgroundColor: item.color }]}>
                        <Ionicons name={item.icon} size={16} color="#1B1B1F" />
                    </View>
                    <Text style={styles.label}>{item.label}</Text>
                </Pressable>
            )}
        />
    )
}

export default CategoryPills

const styles = StyleSheet.create({
    list: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        gap: 12,
    },
    pill: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        paddingVertical: 8,
        paddingHorizontal: 12,
        gap: 8,
        borderWidth: 1,
        borderColor: '#EFE3D6',
    },
    iconWrap: {
        height: 26,
        width: 26,
        borderRadius: 13,
        alignItems: 'center',
        justifyContent: 'center',
    },
    label: {
        fontSize: 13,
        color: '#1B1B1F',
        fontWeight: '600',
    },
})
