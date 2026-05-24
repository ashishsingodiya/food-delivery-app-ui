import React from 'react'
import { FlatList, Image, StyleSheet, Text, View } from 'react-native'

type Promo = {
    id: string
    title: string
    subtitle: string
    image: string
    tone: string
}

type PromoStripProps = {
    promos: Promo[]
}

const PromoStrip = ({ promos }: PromoStripProps) => {
    return (
        <FlatList
            data={promos}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
                <View style={[styles.card, { backgroundColor: item.tone }]}>
                    <View style={styles.textWrap}>
                        <Text style={styles.title}>{item.title}</Text>
                        <Text style={styles.subtitle}>{item.subtitle}</Text>
                    </View>
                    <Image source={{ uri: item.image }} style={styles.image} />
                </View>
            )}
        />
    )
}

export default PromoStrip

const styles = StyleSheet.create({
    list: {
        paddingHorizontal: 16,
        gap: 12,
    },
    card: {
        width: 240,
        borderRadius: 18,
        padding: 14,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    textWrap: {
        flex: 1,
        paddingRight: 10,
    },
    title: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1B1B1F',
    },
    subtitle: {
        fontSize: 12,
        color: '#3C3F45',
        marginTop: 4,
    },
    image: {
        width: 64,
        height: 64,
        borderRadius: 12,
    },
})
