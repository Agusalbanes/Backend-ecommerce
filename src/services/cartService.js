import Cart from "../models/cartModel.js"

export async function getCartByUser(userId) {
    try {
    let cart = await Cart.findOne({ user: userId }).populate("items.product")
    if (!cart) {
        cart = new Cart({ user: userId, items: [] })
        await cart.save()
    }
    return cart
} catch (error) {
    throw new Error("Error al obtener el carrito:" + error.message)
}
}

export async function addItemToCart(userId, productId, quantity = 1) {
    try {
    const cart = await getCartByUser(userId)

    const existingItem = cart.items.find(item => item.product.toString() === productId)
    if (existingItem) {
        existingItem.quantity += quantity
    } else {
        cart.items.push({ product: productId, quantity })
    }

    await cart.save()
    return await cart.populate("items.product")
} catch (error) {
    throw new Error("Error al agregar producto al carrito:" +error.message)
}
}

export async function updateItemInCart(userId, productId, quantity) {
    try {
    const cart = await getCartByUser(userId)
    const item = cart.items.find(item => item.product.toString() === productId)
    if (!item) throw new Error("Producto no encontrado en el carrito")

    if (quantity <= 0) {
        cart.items = cart.items.filter(i => i.product.toString() !== productId)
    } else {
        item.quantity = quantity
    }

    await cart.save()
    return await cart.populate("items.product")
} catch (error) {
    throw new Error("Error al actualizar producto:" + error.message)
}
}

export async function removeItemFromCart(userId, productId) {
    try {
    const cart = await getCartByUser(userId)
    cart.items = cart.items.filter(item => item.product.toString() !== productId)
    await cart.save()
    return await cart.populate("items.product")
} catch (error) {
    throw new Error("Error al eliminar producto:" +error.message)
}
}

export async function clearCart(userId) {
    try {
    const cart = await getCartByUser(userId)
    cart.items = []
    await cart.save()
    return await cart.populate("items.product")
} catch (error) {
    throw new Error("Error al limpiar carrito:" +error.message)
}
}
