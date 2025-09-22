<template>
  <section class="size-10 fixed bottom-[440px] p-2 rounded-full z-10 bg-gray-200" id="cart-icon">
    <div class="size-full mt-0.5 relative cursor-pointer flex items-center justify-center" @click="goToCartPage">
      <i class="fa-solid fa-cart-shopping text-maincolor"></i>
      <span
          v-if="totalItems > 0"
          class="absolute top-[-16px] left-[15px] bg-red-600 text-white text-xs font-bold rounded-full px-2 py-0.5"
      >
      {{ totalItems }}
    </span>
    </div>
  </section>
</template>

<script setup>
import {useCartStore} from '@/stores/Function/CartStore.js'
import {useRouter} from 'vue-router'
import {computed} from 'vue'
import { onMounted, onBeforeUnmount , ref } from 'vue'

const cartIcon = ref(null)

const cartStore = useCartStore()
const router = useRouter()

const totalItems = computed(() => cartStore.totalItems)

const goToCartPage = () => {
  router.push('/cart') // مسیر صفحه سبد خرید
}

// function updateCartIconPosition() {
//   const scrollY = window.scrollY || window.pageYOffset
//   const maxBottom =  665
//   const minBottom = 20
//
//   // فرضا می‌خوایم bottom کم بشه هر چی بیشتر اسکرول می‌کنی (تا حداقل minBottom)
//   // یه فرمول ساده:
//   let newBottom = maxBottom - scrollY
//
//   // محدود کردن مقدار bottom بین minBottom و maxBottom
//   if (newBottom < minBottom) newBottom = minBottom
//   if (newBottom > maxBottom) newBottom = maxBottom
//
//   if (cartIcon.value) {
//     cartIcon.value.style.bottom = newBottom + 'px'
//   }
// }
//
// onMounted(() => {
//   cartIcon.value = document.getElementById('cart-icon')
//   updateCartIconPosition()
//   window.addEventListener('scroll', updateCartIconPosition)
// })
//
// onBeforeUnmount(() => {
//   window.removeEventListener('scroll', updateCartIconPosition)
// })
</script>

<style scoped>

#cart-icon {
  position: absolute;
  left: 20px;
  top: 20px;
  transition: bottom 0.3s ease;
  /* برای نمای بهتر */
  font-size: 2rem;
  background: #ffcc00;
  padding: 10px 15px;
  border-radius: 50%;
  cursor: pointer;
  user-select: none;
}

</style>
