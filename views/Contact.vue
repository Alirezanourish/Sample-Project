<script setup>
import Footer from "@/components/Layout/Footer.vue";
</script>

<template>
<section dir="rtl" class="mb-10 animate__animated animate__fadeIn" id="box">
  <div class="">
    <h2
        class="text-center mt-5 relative text-3xl font-Pinar before:content-[''] before:absolute before:w-31 before:h-[3px] before:bg-purple-500 before:-bottom-2 before:left-177 after:content-[''] after:absolute after:w-11 after:h-[3px] after:bg-purple-500 after:-bottom-4 after:left-187">با ما در تماس باشید!</h2>
    <p class="font-Yekan text-center mt-7 text-sm tracking-wider text-gray-500 font-bold">.ما خوشحال خواهیم شد از شما
      بشنویم</p>
  </div>
  <div class="flex w-[950px] m-auto mt-15">
    <div class="flex-1 text-center">
      <i class="fa-solid fa-phone text-5xl mb-15 text-secondery"></i>
      <h5 class="font-bold font-Yekan mb-2">شماره تماس</h5>
      <p class="font-bold">
        09139616246
        <br>
        03155464723
      </p>
    </div>
    <div class="flex-1 text-center">
<i class="fa-solid fa-envelope mb-15 text-5xl text-secondery"></i>
      <h5 class="font-bold font-Yekan mb-2">ایمیل ها</h5>
      <p class="font-bold">
        aviatgroup@gmail.com
        <br>
        info@avitagroup.com
      </p>
    </div>
    <div class="flex-1 text-center">
      <i class="fa-solid fa-location-dot text-secondery text-5xl mb-15"></i>
      <h5 class="font-bold font-Yekan mb-2">آدرس شرکت</h5>
      <p class="font-bold font-Yekan">کاشان، میدان شهید زجاجی، بلوار ملاصدرا، بلوار دانشگاه، پارک علم و فناوری دانشگاه
        کاشان</p>
    </div>
  </div>
  <form action="#" class="mt-[40px] m-auto w-[70%]">
    <div class="flex gap-1">
      <label for="name"></label>
      <input type="text" name="name" id="name" placeholder="نام خود را وارد کنید :" minlength="3"
             maxlength="15" required
             class="bg-gray-400/30 w-[50%] p-3 rounded-md font-Yekan focus:border-maincolor focus:outline focus:outline-maincolor focus:border-1">
      <label for="phone-number"></label>
      <input type="text" name="phone-number" id="phone-number" placeholder="شماره تماس خود را وارد نمایید!"
             inputmode="numeric" required
             class="bg-gray-400/30 w-[50%] p-3 rounded-md font-Yekan focus:border-maincolor focus:outline focus:outline-maincolor focus:border-1">
    </div>
    <div class="flex gap-1 mt-2">
      <label for="email"></label>
      <input type="email" name="email" id="email" placeholder="لطفا آدرس ایمیل را وارد نمایید!" required
             class="bg-gray-400/30 w-[50%] p-3 rounded-md font-Yekan focus:border-maincolor focus:outline focus:outline-maincolor focus:border-1">
      <label for=""></label>
      <input type="text" name="subject" id="subject" placeholder="موضوع:"
             class="bg-gray-400/30 w-[50%] p-3 rounded-md font-Yekan focus:border-maincolor focus:outline focus:outline-maincolor focus:border-1">
    </div>
    <div class="mt-2">
      <label for="text"></label>
      <textarea name="text" id="text" cols="30" rows="10" placeholder="پیام خود را در این قسمت برای ما بنویسید!"
                class="bg-gray-400/30 w-[100%] rounded-md p-3 font-Yekan focus:border-maincolor focus:outline focus:outline-maincolor focus:border-1"></textarea>
    </div>
    <button class="font-bold font-Yekan mt-2 bg-secondery p-2 text-white rounded-md hover:bg-maincolor transition duration-300">
      <i class="fa-solid fa-paper-plane align-middle text-white"></i>
      ارسال پیام
    </button>

  </form>
</section>
  <Footer/>
</template>

<style scoped>

</style>