import Ionicons from '@expo/vector-icons/Ionicons'
import { useNavigation } from '@react-navigation/native'
import React from 'react'
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { restaurants } from '../../data/restaurants'
import { searchQuickFilters } from '../../data/search'

const SearchScreen = () => {
  const navigation = useNavigation<any>()
  const [query, setQuery] = React.useState('')

  const filteredRestaurants = restaurants.filter((item) => {
    const target = `${item.name} ${item.cuisine}`.toLowerCase()
    return target.includes(query.trim().toLowerCase())
  })

  const showResults = query.trim().length > 0

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Search</Text>
        <Pressable style={styles.iconButton}>
          <Ionicons name="options-outline" size={18} color="#1B1B1F" />
        </Pressable>
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color="#7A7F87" />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search for restaurants or dishes"
          placeholderTextColor="#7A7F87"
          style={styles.searchInput}
        />
        {query.length > 0 && (
          <Pressable onPress={() => setQuery('')}>
            <Ionicons name="close-circle" size={18} color="#7A7F87" />
          </Pressable>
        )}
      </View>

      <FlatList
        data={showResults ? filteredRestaurants : restaurants}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View>
            {!showResults && (
              <View>
                <Text style={styles.sectionTitle}>Quick filters</Text>
                <View style={styles.chipRow}>
                  {searchQuickFilters.map((item) => (
                    <Pressable key={item} style={styles.chipAlt}>
                      <Text style={styles.chipText}>{item}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            )}

            <View style={styles.resultsHeader}>
              <Text style={styles.sectionTitle}>
                {showResults ? 'Results' : 'All restaurants'}
              </Text>
              <Text style={styles.resultCount}>
                {filteredRestaurants.length} found
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="search" size={32} color="#E4572E" />
            <Text style={styles.emptyTitle}>No matches found</Text>
            <Text style={styles.emptySubtitle}>Try a different keyword.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <Pressable
            style={styles.resultCard}
            onPress={() =>
              navigation.navigate('HomeTab', {
                screen: 'RestaurantDetail',
                params: { id: item.id },
              })
            }
          >
            <Image source={{ uri: item.images[0] }} style={styles.resultImage} />
            <View style={styles.resultBody}>
              <View style={styles.resultTopRow}>
                <Text style={styles.resultName}>{item.name}</Text>
                <View style={styles.ratingPill}>
                  <Ionicons name="star" size={12} color="#F4C430" />
                  <Text style={styles.ratingText}>{item.rating.toFixed(1)}</Text>
                </View>
              </View>
              <Text style={styles.resultMeta}>{item.cuisine} • {item.address}</Text>
              <View style={styles.resultInfoRow}>
                <View style={styles.infoChip}>
                  <Ionicons name="time" size={12} color="#1B1B1F" />
                  <Text style={styles.infoChipText}>{item.deliveryTime}</Text>
                </View>
                <View style={styles.infoChip}>
                  <Ionicons name="cash" size={12} color="#1B1B1F" />
                  <Text style={styles.infoChipText}>Rs {item.deliveryFee}</Text>
                </View>
              </View>
            </View>
          </Pressable>
        )}
      />
    </SafeAreaView>
  )
}

export default SearchScreen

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
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: 16,
    marginBottom: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#EFE3D6',
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#1B1B1F',
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 120,
    paddingTop: 12,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B1B1F',
    marginBottom: 8,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  chipAlt: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3EEE7',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1B1B1F',
  },
  resultsHeader: {
    marginTop: 4,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  resultCount: {
    fontSize: 12,
    color: '#6B6F76',
  },
  resultCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
    minHeight: 110
  },
  resultImage: {
    width: 96,
    resizeMode: "cover"
  },
  resultBody: {
    flex: 1,
    padding: 12,
  },
  resultTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  resultName: {
    flex: 1,
    paddingRight: 8,
    fontSize: 15,
    fontWeight: '700',
    color: '#1B1B1F',
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#1B1B1F',
  },
  ratingText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  resultMeta: {
    marginTop: 6,
    fontSize: 12,
    color: '#6B6F76',
  },
  resultInfoRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  infoChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F3EEE7',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  infoChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1B1B1F',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B1B1F',
  },
  emptySubtitle: {
    fontSize: 12,
    color: '#6B6F76',
  },
})