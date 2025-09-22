<template>
  <div dir="rtl" class="min-h-screen bg-gray-100 p-6">
    <div class="max-w-4xl mx-auto bg-white shadow rounded-lg p-6">
      <h1 class="text-2xl text-center text-secondery font-bold font-Pinar mb-6">سبد خریـد شما</h1>

      <!-- لیست محصولات سبد خرید -->
      <div class="space-y-4" v-if="cart.length">
        <div v-for="item in cart" :key="item.id" class="flex items-center justify-between border-b pb-4">
          <div class="flex items-center space-x-4 rtl:space-x-reverse">
            <img :src="item.image" alt="محصول" class="w-20 h-20 object-cover rounded ml-2" />
            <div>
              <h2 class="text-lg font-bold font-Yekan pr-2 pl-2">{{ item.name }}</h2>
              <p class="text-sm text-gray-500 font-Yekan pr-2 pl-2">{{ item.description }}</p>
            </div>
          </div>

          <div class="text-center">
            <input
                type="number"
                min="1"
                class="w-20 text-center border rounded py-1 m-auto"
                v-model.number="item.quantity"
                @change="onQuantityChange(item.id, item.quantity)"
            />
            <p class="text-gray-900 font-bold font-Yekan mt-2 mb-2 inline-block">
              {{ formatPrice(item.price * item.quantity) }} تومان
            </p>
            <button
                @click="removeFromCart(item.id)"
                class="text-white bg-red-600 p-2 rounded-lg block text-center w-20 font-bold font-Yekan m-auto"
            >
              حذف
            </button>
          </div>
        </div>
      </div>

      <!-- اگر سبد خالی بود -->
      <div v-else class="text-center text-gray-500 py-10 font-bold font-Yekan">
        سبد خرید شما خالی است.
      </div>

      <!-- جمع کل و ادامه خرید -->
      <div class="mt-8 border-t pt-6" v-if="cart.length">
        <div class="flex justify-between text-lg font-medium">
          <span class="font-bold font-Pinar">جمع کل:</span>
          <span class="font-bold font-Yekan">{{ formatPrice(totalPrice) }} تومان</span>
        </div>
        <button
            class="w-full mt-6 bg-maincolor text-white font-bold font-Yekan py-3 rounded hover:bg-secondery transition"
        >
          ادامه فرایند خرید
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/Function/CartStore.js'
import { storeToRefs } from 'pinia'

// Store
const cartStore = useCartStore()
const { cart, totalPrice } = storeToRefs(cartStore)
const { updateQuantity, removeFromCart } = cartStore

// تابع به‌روزرسانی تعداد
const onQuantityChange = (productId, quantity) => {
  const safeQuantity = Number(quantity)
  if (safeQuantity > 0) {
    updateQuantity(productId, safeQuantity)
  }
}

// فرمت کردن قیمت
const formatPrice = (num) => {
  const number = Number(num)
  if (isNaN(number)) return '۰'
  return number.toLocaleString('fa-IR') // نمایش فارسی با جداکننده
}
</script>
