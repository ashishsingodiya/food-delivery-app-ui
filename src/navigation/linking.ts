import { LinkingOptions } from '@react-navigation/native'

const linking: LinkingOptions<any> = {
  prefixes: ['foodapp://'],

  config: {
    screens: {
      HomeTab: {
        screens: {
          RestaurantDetail: 'restaurant/:id',
        },
      },
    },
  },
}

export default linking