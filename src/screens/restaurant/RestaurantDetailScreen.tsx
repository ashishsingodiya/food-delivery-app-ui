import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { restaurants } from '../../data/restaurants';

const RestaurantDetailScreen = ({ route }: any) => {
  const { id } = route.params || {}
  const restaurant = restaurants.find((r) => r.id === id)

  const navigation = useNavigation<any>()

  return (
    <View>
      <Text>RestaurantDetailScreen</Text>
      <Text>{`Name: ${restaurant?.name}`}</Text>
      <Button title="Go to cart" onPress={() => navigation.navigate("Cart")} />
    </View>
  )
}

export default RestaurantDetailScreen

const styles = StyleSheet.create({})