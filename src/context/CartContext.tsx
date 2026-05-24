import React, { createContext, useContext, useState } from 'react'

export type CartItem = {
    id: string
    restaurantId: string
    name: string
    price: number
    isVeg: boolean
    image: string
    quantity: number
}

type CartContextType = {
    cartItems: CartItem[]
    addToCart: (item: Omit<CartItem, 'quantity'>) => void
    decrementItem: (id: string) => void
    removeFromCart: (id: string) => void
    clearCart: () => void
}

const CartContext = createContext<CartContextType | null>(null)

const CartProvider = ({ children }: { children: React.ReactNode }) => {
    const [cartItems, setCartItems] = useState<CartItem[]>([])

    const addToCart = (item: Omit<CartItem, 'quantity'>) => {
        setCartItems((prev) => {
            const existing = prev.find((cartItem) => cartItem.id === item.id)

            if (existing) {
                return prev.map((cartItem) =>
                    cartItem.id === item.id
                        ? { ...cartItem, quantity: cartItem.quantity + 1 }
                        : cartItem
                )
            }

            return [...prev, { ...item, quantity: 1 }]
        })
    }

    const decrementItem = (id: string) => {
        setCartItems((prev) =>
            prev
                .map((item) =>
                    item.id === id ? { ...item, quantity: item.quantity - 1 } : item
                )
                .filter((item) => item.quantity > 0)
        )
    }

    const removeFromCart = (id: string) => {
        setCartItems((prev) => prev.filter((item) => item.id !== id))
    }

    const clearCart = () => {
        setCartItems([])
    }

    return (
        <CartContext.Provider
            value={{ cartItems, addToCart, decrementItem, removeFromCart, clearCart }}
        >
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider

export const useCart = () => {
    const context = useContext(CartContext)

    if (!context) {
        throw new Error('useCart must be used within CartProvider')
    }

    return context
}