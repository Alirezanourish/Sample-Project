<template>
  <div class="animate__animated animate__fadeInRightBig">
    <div
        class="w-full h-screen object-cover bg-[url(/src/assets/images/main_bg.jpg)] bg-cover bg-fixed bg-center animate-zoom animate-infinite">
      <header dir="rtl" class="text-right p-5">
        <nav class="flex justify-around items-center w-full">

          <a href="" class="logo">
            <img src="@/assets/images/logo_avita.png" alt="" class="h- w-48">
          </a>
          <div class="flex gap-x-">
            <ul class="flex gap-x-11 m-5 font-Yekan font-bold justify-evenly p-4">
              <router-link to="/Login">
              <li class="hover:text-purple-600 transition duration-200 text-white">
                ورود
                <i class="fa-solid fa-arrow-right-to-bracket text-sm mr-2"></i>
              </li>
              </router-link>
              <router-link to="/Shop#box" class="hover:text-purple-800 transition duration-200 text-white">
                <a href="">دوره آموزشی</a>
                <i class="fa-solid fa-user-tie mr-2 text-sm"></i>
              </router-link>
              <li class="hover:text-purple-800 transition duration-200 text-white">
                <router-link to="/ContactUs#box">تماس با ما</router-link>
                <i class="fa-solid fa-phone text-sm mr-2"></i>
              </li>
              <router-link to="/Services#box">
                <li class="hover:text-purple-800 transition duration-200 text-white">
                  محصولات و خدمات
                  <i class="fa-solid fa-shop mr-2 text-sm"></i>
                </li>
              </router-link>
              <li class="hover:text-purple-800 transition duration-200 text-white">
                <a href="">پشتیبانی</a>
                <i class="fa-solid fa-headphones mr-2 text-sm"></i>
              </li>
              <router-link to="/Cart">
                <li class="hover:text-purple-800 transition duration-200 text-white">
                  <i class="fa-solid fa-shopping-basket mr-2 text-lg"></i>
                </li>
              </router-link>
            </ul>

            <router-link to="/Bar"
                         class="flex items-center m-7 hover:text-purple-800 transition duration-200 text-white">
              <i class="fa-solid fa-bars text-xl"></i>
            </router-link>

          </div>
        </nav>
      </header>
      <div class="min-h-60 mt-30 flex">
        <header
            class="text-center m-auto mb-0 w-full h-50 p-6 backdrop-filter-none hover:backdrop-blur-xs transition duration-240">
          <h2 class="font-Yekan font-bold text-2xl text-white">!ما خیلی خلاقیم</h2>
          <br>
          <div>
            <h1 class="font-Pinar text-5xl text-white tracking-wide">{{ index }}
              <span class="text-secondery text-left">{{ items }}</span>
            </h1>
          </div>
          <br>
          <p class="text-gray-500 font-Yekan tracking-widest">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت
            چاپ</p>
        </header>
      </div>
      <div class="min-h-7 m-auto w-150">
        <form class="m-auto flex justify-center items-center relative">
          <input type="search" name="search" placeholder="دنبال چه خدمـاتی هستید؟" dir="rtl" autocomplete="off"
                 class="bg-gray-400/30 w-125 p-3 mr-1 rounded-xl text-white font-Yekan">
          <button type="button"
                  class="text-white  rounded-xl font-Yekan bg-secondery hover:bg-maincolor transition duration-300">
            <i class="fa-solid fa-magnifying-glass p-4"></i>
          </button>
        </form>


      </div>
    </div>
  </div>
</template>

<script setup>
import {computed, onBeforeUnmount, onMounted, ref} from "vue";

const texts = ["Electronic Business Corporate", "شرکت تجارت الکترونیک"];
const currentIndex = ref(null);
let interVal = null;
const index = ref('شرکت تجارت الکترونیک');
const currentText = computed(() => texts[currentIndex.value]);

onMounted(() => {
  interVal = setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % texts.length;
    index.value = texts[currentIndex.value];
  }, 2000);
});

onBeforeUnmount(() => {
  clearInterval(interVal);
});

const words = ["Avita", "اَویتــا"];
const showoItems = ref(null);
let space = null;
const items = ref('اَویتــا');
const showItems = computed(() => items[showoItems.value]);

onMounted(() => {
  space = setInterval(() => {
    showoItems.value = (showoItems.value + 1) % words.length;
    items.value = words[showoItems.value];
  }, 2000);
});


onBeforeUnmount(() => {
  clearInterval(showoItems);
});
</script>

<style scoped>


</style>