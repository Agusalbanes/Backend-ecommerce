import {
    getCartByUser,
    addItemToCart,
    updateItemInCart,
    removeItemFromCart,
    clearCart
} from "../services/cartService.js"

export const getCart = async (req, res) => {
    try {
        const cart = await getCartByUser(req.user.id)
        res.status(200).json(cart)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const addToCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body
        const cart = await addItemToCart(req.user.id, productId, quantity)
        res.status(200).json(cart)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const updateCartItem = async (req, res) => {
    try {
        const { productId, quantity } = req.body
        const cart = await updateItemInCart(req.user.id, productId, quantity)
        res.status(200).json(cart)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const removeCartItem = async (req, res) => {
    try {
        const { productId } = req.body
        const cart = await removeItemFromCart(req.user.id, productId)
        res.status(200).json(cart)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const clearUserCart = async (req, res) => {
    try {
        const cart = await clearCart(req.user.id)
        res.status(200).json(cart)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
