<script setup>
import {ref} from 'vue'

const testimonials = [
  {
    id: 1,
    name: "ایمان محمدی",
    position: "مدیرعامل مپنا",
    avatar: "/src/assets/images/customer_1.jpg",
    content: "پشتیبانی خیلی خوب و سریع بود، سوال‌هام رو با حوصله جواب دادند. خرید از اینجا تجربه‌ی راحت و لذت‌بخشی بود.",
    rating: 5
  },
  {
    id: 1,
    name: "علیرضا نورانی",
    position: "مدیرعامل سیدار",
    avatar: "/src/assets/images/cbb07b87f77d89afe79fe9efea8a900ea91a22fc89e9e91334c4ed3b54621cdc.jpg",
    content:
        "خیلی از سایت شما خوشم اومد، طراحی تمیز و کاربرپسندی داره. اطلاعات محصولات هم کامل و مفیده. ممنون از زحماتتون!",
    rating: 5
  },
  {
    id: 2,
    name: "وحید جوکار",
    position: "موسس تخفیفان",
    avatar: "/src/assets/images/60be164dded534692960126bf338886d4485e3a5faa28356f8f003a0168d52d0.jpg",
    content: "راهنمایی‌ها و توضیحات محصولات بسیار دقیق و کاربردی بود. انتخاب و خرید برام خیلی راحت‌تر شد. ممنونم!",
    rating: 4
  },
  {
    id: 2,
    name: "شیرین آزادی",
    position: "کاربر عادی",
    avatar: "/src/assets/images/f9441ab6a2b96b2ae169206a33323f1c337bb6904179bc81fbb8151d7abe5c47.jpg",
    content: "طراحی سایت بسیار کاربرپسند بوده و امکانات متنوعی برای انتخاب محصولات فراهم شده است. امیدوارم این روند با حفظ کیفیت ادامه یابد.",
    rating: 4
  }
];

const currentIndex = ref(0);

function prev() {
  currentIndex.value = (currentIndex.value - 1 + testimonials.length) % testimonials.length;
}

function next() {
  currentIndex.value = (currentIndex.value + 1) % testimonials.length;
}
</script>

<template>
  <section dir="rtl" class="pt-10 bg-gray-50 relative">
    <button
        @click="prev"
        class="absolute top-89 left-50 transform -translate-y-1/2 bg-gray-200 hover:bg-gray-300 rounded-full p-2 cursor-pointer"
    >
      <!-- آیکن فلش چپ -->
      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24"
           stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
      </svg>
    </button>

    <!-- دکمه راست -->
    <button
        @click="next"
        class="absolute top-89 right-50 transform -translate-y-1/2 bg-gray-200 hover:bg-gray-300 rounded-full p-2 cursor-pointer"
    >
      <!-- آیکن فلش راست -->
      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24"
           stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
      </svg>
    </button>
    <div class="mb-7 text-center">
      <h3 class="text-3xl font-Pinar relative inline-block pb-2">
        نظرات کاربران
        <span class="absolute top-10 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-purple-500"></span>
        <span class="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-purple-500 mt-1"></span>
      </h3>
      <p class="font-bold font-Yekan mt-6 text-center text-gray-500 text-sm">نظریات مشتریان قبلی ما را مشاهده می
        نمایید</p>
    </div>

    <div class="min-h-100 flex justify-center items-center gap-4 w-[60%] m-auto animate-pulse">
      <div class="flex-1 relative shadow-2xl rounded-lg">
        <div class="absolute top-4 left-4">
          <img src="/src/assets/images/quote.svg" alt="" class="w-20">
        </div>
        <img :src="testimonials[currentIndex].avatar" alt=""
             class="w-[100px] m-4 border border-t-5 border-r-5 border-b-5 border-l-5 border-t-secondery border-r-secondery border-gray-400/30 rounded-full">
        <h3 class="inline-block absolute top-5 right-35 text-center text-lg font-bold font-Yekan">{{
            testimonials[currentIndex].name
          }} </h3>
        <h5
            class="inline-block absolute top-12 right-35 text-center font-bold font-Yekan text-sm text-gray-500">
          {{ testimonials[currentIndex].position }}
        </h5>
        <p class="mt-15 font-bold font-Yekan text-sm p-2 text-sm/8 text-gray-600">
          {{ testimonials[currentIndex].content }} </p>

      </div>

    </div>
  </section>
</template>


<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.4s ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}
</style>