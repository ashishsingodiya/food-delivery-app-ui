import { useNavigation } from '@react-navigation/native'
import React from 'react'
import { FlatList, Pressable, Text } from 'react-native'
import { restaurants } from '../../data/restaurants'


const Restaurant = ({ item }: any) => {
  const navigation = useNavigation<any>()
  return (
    <Pressable onPress={() => { navigation.navigate("RestaurantDetail", { id: item.id }) }}>
      <Text>{item.id}</Text>
      <Text>{item.name}</Text>
    </Pressable>
  )
}

const HomeScreen = () => {
  return (
    <FlatList
      data={restaurants}
      renderItem={({ item }) => <Restaurant item={item} />}
      keyExtractor={(item) => item.id}
    />
  )
}

export default HomeScreen