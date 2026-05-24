import AsyncStorage from '@react-native-async-storage/async-storage'
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

const AuthContext = createContext<any>(null)

const AuthProvider = ({ children }: any) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    checkLoginStatus()
  }, [])

  const checkLoginStatus = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken')

      if (token) {
        setIsLoggedIn(true)
      }
    } catch (error) {
      console.log(error)
    } finally {
      setIsLoading(false)
    }
  }

  const login = async () => {
    try {
      await AsyncStorage.setItem('userToken', 'dummy-token')

      setIsLoggedIn(true)
    } catch (error) {
      console.log(error)
    }
  }

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('userToken')

      setIsLoggedIn(false)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider

export const useAuth = () => useContext(AuthContext)