<script setup>
import Header from "@/components/Layout/Header.vue";
import Footer from "@/components/Layout/Footer.vue";

import {scrollToTopWithDuration} from "@/scrollToTop.js";
</script>

<template>
  <div class="mt-5 animate__animated animate__fadeIn" id="box" @click="scrollToTopWithDuration">
    <h2
        class="text-center relative text-3xl font-Pinar before:content-[''] before:absolute before:w-26 before:h-[3px] before:bg-purple-500 before:-bottom-2 before:left-179.5 after:content-[''] after:absolute after:w-11 after:h-[3px] after:bg-purple-500 after:-bottom-4 after:left-187">
      خدمات ما</h2>
    <p class="font-Yekan text-center mt-7 text-sm tracking-wider text-gray-500 font-bold">لیستی از خدمات ما را مشاهده می
      کنید</p>

    <div class="flex justify-center items-center mt-5 h-100">
      <div class="flex mt-5 justify-center gap-6.5 w-300">
        <div
            class="group flex-1 h-80 text-center pt-3  rounded-br-[50px] rounded-tr-[15px] rounded-tl-[15px] rounded-bl-[15px] relative shadow-2xl/50 hover:-translate-y-7 hover:bg-secondery hover:text-white transition duration-300 cursor-pointer">
          <div
              class="flex justify-center items-center bg-gray-300/40 m-auto w-[75px] h-[70px] rounded-2xl group-hover:bg-white transition duration-300">
            <i class="fa-solid fa-globe text-3xl text-secondery"></i>
          </div>
          <h4 class="mt-6 mb-6 font-bold font-Yekan">طراحی وب</h4>
          <p class="font-Yekan mb-12 text-sm pl-3 pr-3">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است</p>
          <p class="font-Yekan text-xs">جزئیات بیشتر</p>
          <i class="fa-solid fa-arrow-left absolute bottom-[39px] left-[79px] text-secondery group-hover:text-white transition duration-300"></i>
        </div>
        <div
            class="group flex-1 h-80 text-center pt-3  rounded-br-[50px] rounded-tr-[15px] rounded-tl-[15px] rounded-bl-[15px] relative shadow-2xl/50 hover:-translate-y-7 hover:bg-secondery hover:text-white transition duration-300 cursor-pointer">
          <div
              class="bg-gray-300/40 m-auto w-[75px] h-[70px] flex justify-center items-center rounded-2xl group-hover:bg-white transition duration-300">
            <i class="fa-solid fa-palette text-3xl text-secondery"></i>
          </div>
          <h4 class="mt-6 mb-6 font-Yekan font-bold">برندسازی</h4>
          <p class="font-Yekan mb-12 text-sm pl-3 pr-3">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است</p>
          <p class="font-Yekan text-xs">جزئیات بیشتر</p>
          <i class="fa-solid fa-arrow-left absolute bottom-[39px] left-[79px] text-secondery group-hover:text-white transition duration-300"></i>
        </div>
        <div
            class="group flex-1 h-80 text-center pt-3  rounded-br-[50px] rounded-tr-[15px] rounded-tl-[15px] rounded-bl-[15px] relative shadow-2xl/50 hover:-translate-y-7 hover:bg-secondery hover:text-white transition duration-300 cursor-pointer">
          <div
              class="flex justify-center items-center bg-gray-300/40 m-auto w-[75px] h-[70px] rounded-2xl group-hover:bg-white transition duration-300">
            <i class="fa-solid fa-shield-halved text-3xl text-secondery"></i>
          </div>
          <h4 class="mt-6 mb-6 font-bold font-Yekan">بهینه سازی سئو</h4>
          <p class="font-Yekan mb-12 text-sm pl-3 pr-3">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است</p>
          <p class="font-Yekan text-xs">جزئیات بیشتر</p>
          <i class="fa-solid fa-arrow-left absolute bottom-[39px] left-[79px] text-secondery group-hover:text-white transition duration-300"></i>
        </div>
        <div
            class=" group flex-1 h-80 text-center pt-3  rounded-br-[50px] rounded-tr-[15px] rounded-tl-[15px] rounded-bl-[15px] relative shadow-2xl/50 hover:-translate-y-7 hover:bg-secondery hover:text-white transition duration-300 cursor-pointer">
          <div
              class="flex justify-center items-center bg-gray-300/40 m-auto w-[75px] h-[70px] rounded-2xl group-hover:bg-white transition duration-300">
            <i class="fa-solid fa-tree text-3xl text-secondery "></i>
          </div>
          <h4 class="mt-6 mb-6 font-bold font-Yekan">طراحی خلاقانه</h4>
          <p class="font-Yekan mb-12 text-sm pl-3 pr-3">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است</p>
          <p class="font-Yekan text-xs">جزئیات بیشتر</p>
          <i class="fa-solid fa-arrow-left absolute bottom-[39px] left-[79px] text-secondery group-hover:text-white transition duration-300"></i>
        </div>
      </div>

    </div>
  </div>
  <Footer/>
</template>

<style scoped>


</style>