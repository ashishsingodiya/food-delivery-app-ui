import { StyleSheet, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native';
import React from 'react'
import { Button } from 'react-native'

const CartScreen = () => {
    const navigation = useNavigation<any>()
  return (
    <View>
      <Text>CartScreen</Text>
      <Button title='Go back' onPress={() => navigation.goBack()}/>
    </View>
  )
}

export default CartScreen

const styles = StyleSheet.create({})