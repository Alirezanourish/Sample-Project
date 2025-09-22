<template>
  <CartIcon/>
  <div dir="rtl" id="box"
       class="min-h-screen bg-white p-6 font-vazir text-right flex gap-5 relative animate__animated animate__fadeIn">
    <div class="max-w-4xl mr-30 bg-gray-50 rounded-lg shadow-md p-6">
      <!-- بخش اطلاعات دوره -->
      <header dir="rtl" class="mb-8">
        <h1 class="text-2xl font-bold font-Pinar text-maincolor  mb-5 p-1">{{ product.name || `-` }}</h1>
        <img :src="'/' + product.image" :alt="product.name"
             class="m-auto rounded-md max-w- h-90 object-cover hover:scale-105 transition duration-300">
      </header>

      <!-- بخش تعداد توزیع -->
      <section class="mb-8 p-4 bg-white rounded-lg">
        <h2 class="text-xl font-semibold text-gray-700 mb-4"></h2>
        <div class="mb-2">
          <span class="font-medium text-gray-700 font-Pinar">مدرس این دوره:</span>
          <span class="text-secondery mr-2 font-bold font-Yekan">{{ product.teacher }}</span>
        </div>
      </section>

      <div class="border-t border-gray-200 my-6"></div>

      <!-- بخش توضیحات دوره -->
      <section dir="rtl">
        <h2 class="text-2xl font-bold font-Pinar text-maincolor mb-4">توضیحات دوره</h2>
        <div class="leading-relaxed space-y-4">
          <p class="font-bold font-Yekan text-lg/8">{{ product.explain1 }}</p>
          <p class="font-bold font-Yekan text-lg/8">{{ product.explain2 }}</p>
          <p class="font-bold font-Yekan text-lg/8">{{ product.explain3 }}</p>
        </div>

        <div class="mt-5">
          <h2 class="font-bold font-Pinar text-2xl text-maincolor ">پیش نیاز های این دوره</h2>
          <p class="font-bold font-Yekan mt-3 text-lg/8">{{ product.prerequisite }}</p>
        </div>
      </section>
    </div>

    <!--باکس استیکی-->
    <div class="">
      <div dir="rtl"
           class="bg-gray-50 rounded-lg shadow-md border border-gray-200 p-6 font-vazir text-right w-85">

        <!-- عنوان بخش -->
        <h2 class="text-xl font-bold text-gray-800 mb-6 pb-2 border-b border-gray-200 font-Yekan">اطلاعات دوره</h2>

        <!-- اطلاعات مدرس و مدت دوره -->
        <div class="space-y-4 mb-6 flex justify-center items-center">
          <div
              class="flex-1 mb-0 text-center">
            <i class="fa-solid fa-user text-lg"></i>
            <p class="text-gray-500 text-sm font-Yekan">مدرس دوره</p>
            <p class="text-gray-800 font-bold mt-1 font-Yekan">{{ product.teacher }}</p>
          </div>

          <div
              class="flex-1 mb-0 text-center">
            <i class="fa-solid fa-clock text-lg"></i>
            <p class="text-gray-500 text-sm font-Yekan">مدت دوره</p>
            <p class="time text-gray-800 font-bold mt-1">{{ product.time }}</p>
          </div>

          <div
              class="flex-1 mb-0 text-center">
            <i class="fa-solid fa-video text-lg"></i>
            <p class="text-gray-500 text-sm font-Yekan">تعداد ویدیو</p>
            <p class="count text-gray-800 font-bold mt-1">{{ product.count }}</p>
          </div>
        </div>

        <!-- بخش قیمت و تخفیف -->
        <div class="">
          <p class="text-gray-500 mb-2 font-Yekan">قیمت دوره:</p>
          <div class="flex items-center space-x-2 space-x-reverse">
            <span class="number text-gray-800 font-bold text-lg mr-0">{{ product.price }}</span>
            <span class="text-gray-500 font-Yekan mr-1">تومان</span>
          </div>
          <div class="mt-5 w-full">
            <button @click="addToCart(product)"
                    class="w-full bg-maincolor hover:bg-secondery text-white font-Yekan font-bold px-4 py-2 rounded-md transition">
              خرید
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <section dir="rtl" class="pr-6">
    <div class="max-w-4xl p-6 mr-30 bg-gray-50 rounded-lg shadow-md">
      <div>
        <h2 class="text-2xl font-Pinar text-maincolor mb-5">گارانتی بازگشت وجه</h2>
        <p class="text-lg font-bold font-Yekan">ما به کیفیت محصولات و رضایت کامل شما ایمان داریم. به همین دلیل، اگر به
          هر دلیلی از خرید
          خود
          راضی
          نبودید،
          می‌توانید ظرف [مدت زمان گارانتی، ۷ روز] از تاریخ دریافت محصول، درخواست بازگشت وجه کنید. فقط کافیست با تیم
          پشتیبانی ما تماس بگیرید تا مراحل بازگشت وجه به سرعت و بدون هیچ دردسری برای شما انجام شود. <span
              class="text-xl text-secondery font-bold">رضایت شما
            اولویت ماست!</span></p>
      </div>
    </div>
  </section>

  <section dir="rtl" class="pr-6">
    <div class="max-w-4xl mr-30 bg-gray-50 rounded-lg shadow-md p-6 mt-5 mb-5">
      <div>
        <h2 class="text-2xl font-Pinar text-maincolor">ارسال نظرات</h2>
        <p class="text-lg font-bold font-Yekan">
          نظرات شما برای ما بسیار ارزشمند است! اگر تجربه خرید یا استفاده از محصولات ما را دارید، خوشحال می‌شویم که نظر
          خود را با ما به اشتراک بگذارید. با ارسال بازخوردتان، نه تنها به ما کمک می‌کنید تا خدمات خود را بهبود دهیم،
          بلکه به دیگر مشتریان نیز در انتخاب درست کمک خواهید کرد. برای ارسال نظر، کافیست فرم زیر را پر کنید یا از بخش
          نظرات در صفحه هر محصول استفاده کنید.
        </p>
      </div>
      <div class="mt-5">
        <form action="#">
          <label for="" class="block mt-2 mb-2 text-lg font-bold font-Yekan text-maincolor">نام خود را وارد
            کنید:</label>
          <input type="text" name="full-name" id="full-name"
                 class="bg-secondery text-white font-Yekan p-3 w-[50%] rounded-lg"
                 placeholder="اسمتو اینجا وارد کن!!" required>
          <label for="suggest" class="block mb-2 mt-2 text-lg font-bold font-Yekan text-maincolor">ارسال دیدگاه:</label>
          <input type="textarea" name="suggest" id="suggest" required
                 class="bg-secondery text-white font-Yekan p-3 w-[50%] rounded-lg"
                 placeholder="نظر خودت رو در این قسمت بنویس.">
        </form>
        <div>
          <button type="submit"
                  class="bg-secondery mt-5 p-2 rounded-md text-white font-bold font-Yekan hover:bg-maincolor transition duration-300 cursor-pointer">
            ثبت نظر
          </button>
        </div>
      </div>
    </div>
  </section>

  <Footer/>
</template>

<script setup>
import Swal from 'sweetalert2'
import Footer from "@/components/Layout/Footer.vue";
import {useProductStore} from "@/stores/Function/Cart.js";
import {useCartStore} from "@/stores/Function/CartStore.js";
import {useRoute} from "vue-router";
import {ref} from "vue";
import CartIcon from "@/components/Layout/CartIcon.vue";

const route = useRoute()
const productId = route.params.id
const store = useProductStore()
const CartStore = useCartStore()

const product = ref()
product.value = store.searchById(productId)

const cart = product
const addToCart = () => {
  CartStore.addToCart(product.value)

  Swal.fire({
    title: 'تبریک!',
    text: 'محصول با موفقیت به سبد خرید اضافه شد',
    icon: 'success',
    confirmButtonText: 'باشه',
    confirmButtonColor: '#3085d6',
    background: '#fff',
    customClass: {
      title: 'font-Yekan',
      popup: 'rtl',
    }
  })
}
</script>

<style>
.number,
.time,
.count {
  font-family: "B Yekan", sans-serif;
}


</style>