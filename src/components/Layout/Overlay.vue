<script setup>


</script>

<template>
  <div class="animate__animated animate__fadeInLeft mt-5 fixed inset-0 bg-white">
    <div class="m-2 flex justify-center relative">
      <img src="../../assets/images/logo_avita.png" alt="avita" class="w-55">
      <router-link to="/">
        <i class="fa-solid fa-xmark absolute top-0 left-0 text-3xl p-2 hover:text-purple-600 transition duration-300"></i>
      </router-link>
    </div>
    <div class="flex justify-center items-center h-100 mt-20">
      <div class="grid grid-cols-2 gap-x-5 gap-y-1 font-Yekan font-bold">
        <div
            class="flex items-center justify-end w-90 h-14 relative bg-gray-100 hover:bg-purple-600 hover:text-white transition duration-300">
          <i class="fa-solid fa-circle-chevron-left absolute right-0 pr-3"></i>
          <router-link to="/ContactUs" class="pr-9">تماس با ما</router-link>
        </div>
        <div
            class="flex items-center justify-end w-90 h-14 relative bg-gray-100 hover:bg-purple-600 hover:text-white transition duration-300">
          <i class="fa-solid fa-circle-chevron-left absolute right-0 pr-3"></i>
          <router-link to="/" class="pr-9">صفحه اصلی</router-link>
        </div>
        <div
            class="flex items-center justify-end w-90 h-14 relative bg-gray-100 hover:bg-purple-600 hover:text-white transition duration-300">
          <i class="fa-solid fa-circle-chevron-left absolute right-0 pr-3"></i>
          <router-link to="/Services#box" class="pr-9">محصولات و خدمات</router-link>
        </div>
        <div
            class="flex items-center justify-end w-90 h-14 relative bg-gray-100 hover:bg-purple-600 hover:text-white transition duration-300">
          <i class="fa-solid fa-circle-chevron-left absolute right-0 pr-3"></i>
          <router-link to="/" class="pr-9">درباره ما</router-link>
        </div>
        <div
            class="flex items-center justify-end w-90 h-14 relative bg-gray-100 hover:bg-purple-600 hover:text-white transition duration-300">
          <i class="fa-solid fa-circle-chevron-left absolute right-0 pr-3"></i>
          <a href="" class="pr-9">فرصت های شغلی</a>
        </div>
        <div
            class="flex items-center justify-end w-90 h-14 relative bg-gray-100 hover:bg-purple-600 hover:text-white transition duration-300">
          <i class="fa-solid fa-circle-chevron-left absolute right-0 pr-3"></i>
          <a href="" class="pr-9">پشتیبانی</a>
        </div>
      </div>
      <div>

      </div>
    </div>
  </div>
</template>

<style scoped>

</style>