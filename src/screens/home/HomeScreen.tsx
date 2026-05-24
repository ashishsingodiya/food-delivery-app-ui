import { useNavigation } from '@react-navigation/native'
import { FlatList, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import CategoryPills from '../../components/CategoryPills'
import HomeHeader from '../../components/HomeHeader'
import HomeSearchBar from '../../components/HomeSearchBar'
import PromoStrip from '../../components/PromoStrip'
import RestaurantCard, { Restaurant } from '../../components/RestaurantCard'
import { homeCategories, homePromos } from '../../data/home'
import { restaurants } from '../../data/restaurants'

type HomeListItem = { id: string; type: 'sticky' | 'promo' } | Restaurant

const HomeScreen = () => {
  const navigation = useNavigation<any>()
  const listData: HomeListItem[] = [
    { id: 'sticky-header', type: 'sticky' },
    { id: 'promo-strip', type: 'promo' },
    ...restaurants,
  ]

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={listData}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        stickyHeaderIndices={[1]}
        ListHeaderComponent={
          <HomeHeader />
        }
        renderItem={({ item }: any) => {
          if ('type' in item && item.type === 'sticky') {
            return (
              <View style={styles.stickyHeader}>
                <View style={styles.searchWrap}>
                  <HomeSearchBar onPress={() => navigation.navigate('Search')} />
                </View>
                <CategoryPills categories={homeCategories} />
              </View>
            )
          }

          if ('type' in item && item.type === 'promo') {
            return (
              <View>
                <PromoStrip promos={homePromos} />
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Top restaurants near you</Text>
                  <Text style={styles.sectionSubtitle}>Freshly curated for Jaipur</Text>
                </View>
              </View>
            )
          }

          return (
            <RestaurantCard
              item={item}
              onPress={() => navigation.navigate('RestaurantDetail', { id: item.id })}
            />
          )
        }}
      />
    </SafeAreaView>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F6F1',
  },
  list: {
    paddingBottom: 24,
    backgroundColor: '#F9F6F1',
  },
  stickyHeader: {
    backgroundColor: '#F9F6F1',
    paddingTop: 4,
  },
  searchWrap: {
    paddingHorizontal: 16,
    paddingBottom: 4,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingTop: 16,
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
})