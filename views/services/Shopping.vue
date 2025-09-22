<template>
  <CartIcon/>
  <section class="mx-auto p-6 bg-gray-100 animate__animated animate__fadeIn" id="box">
    <header class="mb-8 relative">
      <h1
          class="text-3xl font-bold font-Pinar text-center text-black before:content-[''] before:absolute before:w-22 before:h-[3px] before:bg-purple-500 before:bottom-9 before:left-220 after:content-[''] after:absolute after:w-11 after:h-[3px] after:bg-purple-500 after:bottom-7 after:left-226">
        دوره های آموزشی</h1>
      <p class="text-gray-500 text-center mt-6 font-bold font-Yekan">!تمامی دوره های تیم اویتـا را میتوانید در این قسمت
        ببینید</p>
    </header>

    <div dir="rtl" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <div v-for="product in store.products" :key="product.id"
           class="bg-white rounded-lg shadow-md  flex flex-col hover:scale-105 transition duration-300">
        <img :src="product.image" :alt="product.name" class="w-full h-48 object-cover rounded-t-md mb-4"/>
        <h2 @click="router.push(`/Shop/${product.id}/`)"
            class="text-lg font-semibold text-gray-800 p-3 font-Yekan cursor-pointer"
        >{{ product.name }}</h2>
        <p class="text-gray-600 text-sm flex-grow p-3 font-yekan font-bold">{{ product.description }}</p>
        <div class="mt-4 flex items-center justify-between p-4">
          <span class="text-xl font-bold text-maincolor font-Yekan">{{ formatPrice(product.price) }} تومان </span>
          <button @click="addToCart(product)"
                  class="bg-maincolor hover:bg-secondery text-white font-Yekan font-bold px-4 py-2 rounded-md transition">
            خرید
          </button>
        </div>
      </div>
    </div>
  </section>
  <Footer/>
</template>

<script setup>
import Footer from "@/components/Layout/Footer.vue";
import {useProductStore} from "@/stores/Function/Cart.js";
import {useRouter} from "vue-router";
import CartIcon from "@/components/Layout/CartIcon.vue";

const router = useRouter()
const store = useProductStore()
const addToCart = (product) => {
  alert(`محصول "${product.name}" به سبد خرید اضافه شد.`);
}
const formatPrice = (value) => {
  if (typeof value !== "number") return value;

  return value.toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, ",") + " تومان";
}
</script>

<style scoped>
span {
  font-family: "B Yekan", sans-serif;
}
</style>
