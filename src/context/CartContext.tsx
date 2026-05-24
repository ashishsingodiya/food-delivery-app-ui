import React, { createContext, useContext, useState } from 'react'

const CartContext = createContext<any>(null)

const CartProvider = ({ children }: any) => {
    const [cartItems, setCartItems] = useState<any[]>([])

    const addToCart = (item: any) => {
        setCartItems((prev) => [...prev, item])
    }

    const removeFromCart = (id: string) => {
        setCartItems((prev) =>
            prev.filter((item) => item.id !== id)
        )
    }

    const clearCart = () => {
        setCartItems([])
    }


    return (
        <CartContext.Provider
            value={
                {
                    cartItems,
                    addToCart,
                    removeFromCart,
                    clearCart
                }
            }
        >
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider

export const useCart = () => useContext(CartContext)