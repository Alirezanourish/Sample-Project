import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useCartStore = defineStore('cart', () => {
    const cart = ref([])

    // 🟢 مقداردهی اولیه cart از localStorage
    const savedCart = localStorage.getItem('cart')
    cart.value = savedCart ? JSON.parse(savedCart) : []

    // 🟢 ذخیره‌سازی تغییرات cart در localStorage
    watch(cart, (newCart) => {
        localStorage.setItem('cart', JSON.stringify(newCart))
    }, { deep: true })

    // ➕ افزودن به سبد خرید با اعتبارسنجی
    const addToCart = (product) => {
        if (!product?.id) {
            console.error('محصول معتبر نیست: شناسه وجود ندارد')
            return
        }

        const price = typeof product.price === 'string'
            ? Number(product.price.replace(/[^\d]/g, ''))
            : Number(product.price)

        const validatedProduct = {
            ...product,
            price: isNaN(price) ? 0 : price,
            quantity: 1
        }

        const item = cart.value.find(p => p.id === product.id)
        if (item) {
            item.quantity++
        } else {
            cart.value.push(validatedProduct)
        }
    }

    // 🗑 حذف محصول از سبد
    const removeFromCart = (productId) => {
        cart.value = cart.value.filter(p => p.id !== productId)
    }

    // 🔄 به‌روزرسانی تعداد
    const updateQuantity = (productId, quantity) => {
        const item = cart.value.find(p => p.id === productId)
        if (item) {
            const newQuantity = Number(quantity)
            item.quantity = newQuantity > 0 ? newQuantity : 1
        }
    }

    // 📦 تعداد کل آیتم‌ها
    const totalItems = computed(() => {
        return cart.value.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0)
    })

    // 💰 مجموع قیمت کل
    const totalPrice = computed(() => {
        return cart.value.reduce((sum, item) => {
            const price = Number(item.price) || 0
            const quantity = Number(item.quantity) || 0
            return sum + (price * quantity)
        }, 0)
    })

    // 🧹 پاک‌سازی سبد
    const clearCart = () => {
        cart.value = []
    }

    return {
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        totalItems,
        totalPrice,
        clearCart
    }
})
