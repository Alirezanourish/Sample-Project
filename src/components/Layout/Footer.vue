<script setup>

</script>

<template>
  <footer
      class="min-h-110 bg-[url(/src/assets/images/footer_bg.png)] bg-secondery bg-top-right bg-cover bg-no-repeat p-[100px]">
    <div class="m-auto min-h-[110px] w-[80%]">
      <div class="flex min-h-[100px] gap-2">
        <div dir="rtl" class="flex-1">
          <h3 class="font-Pinar p-2 text-white relative after:absolute after:content-[''] after:w-[65px] after:h-[3px] after:bg-white after:bottom-0 after:right-2">
            برچسب ها</h3>
          <ul class="grid grid-cols-3 gap-05 mt-5">
            <li>
              <a href=""
                 class="inline-block bg-black text-white font-Yekan text-xs p-1 rounded-md hover:bg-white/10 transition duration-300">گالری</a>
            </li>
            <li>
              <a href=""
                 class="inline-block bg-black text-white font-Yekan text-xs p-1 rounded-md hover:bg-white/10 transition duration-300">دانلود</a>
            </li>
            <li>
              <a href=""
                 class="inline-block bg-black text-white font-Yekan text-xs p-1 rounded-md hover:bg-white/10 transition duration-300">آموزش</a>
            </li>
            <li>
              <a href=""
                 class="inline-block bg-black text-white font-Yekan text-xs p-1 rounded-md hover:bg-white/10 transition duration-300">برنامه
                نویسی</a>
            </li>
            <li>
              <a href=""
                 class="inline-block bg-black text-white font-Yekan text-xs p-1 rounded-md hover:bg-white/10 transition duration-300">فرانت
                اند</a>
            </li>
            <li>
              <a href=""
                 class="inline-block bg-black text-white font-Yekan text-xs p-1 rounded-md hover:bg-white/10 transition duration-300">بک
                اند</a>
            </li>
            <li>
              <a href=""
                 class="inline-block bg-black text-white font-Yekan text-xs p-1 rounded-md hover:bg-white/10 transition duration-300">آکادمی</a>
            </li>
            <li>
              <a href=""
                 class="inline-block bg-black text-white font-Yekan text-xs p-1 rounded-md hover:bg-white/10 transition duration-300">سئو
                سایت</a>
            </li>
            <li>
              <a href=""
                 class="inline-block bg-black text-white font-Yekan text-xs p-1 rounded-md hover:bg-white/10 transition duration-300">گوگل
                آنالیتیکز</a>
            </li>
            <li>
              <a href=""
                 class="inline-block bg-black text-white font-Yekan text-xs p-1 rounded-md hover:bg-white/10 transition duration-300">طراحی
                سایت</a>
            </li>
          </ul>
        </div>
        <div dir="rtl" class="flex-1">
          <h3
              class="font-Pinar text-white p-2 relative after:absolute after:content-[''] after:w-[65px] after:h-[3px] after:bg-white after:bottom-0 after:right-2">
            دانلود اپلیکیشن</h3>
          <ul class="mt-6 mr-2">
            <li class="mt-3">
              <a href="">
                <img src="/src/assets/images/bazar.png" alt="" class="w-[170px]">
              </a>
            </li>
            <li class="mt-3">
              <a href="">
                <img src="/src/assets/images/play-store.png" alt="" class="w-[170px]">
              </a>
            </li>
            <li class="mt-3">
              <a href="">
                <img src="/src/assets/images/app-store.png" alt="" class="w-[170px]">
              </a>
            </li>
          </ul>
        </div>
        <div dir="rtl" class="flex-1">
          <h3
              class="font-Pinar p-2 relative text-white after:absolute after:content-[''] after:w-[65px] after:h-[3px] after:bg-white after:bottom-0 after:right-2">
            دسترسی
            سریع</h3>
          <ul class="mt-4">
            <li class="m-4 ">
              <i class="fa-solid fa-angle-left align-middle text-white"></i>
              <router-link to="/" @click.native="scrollToTop"
                           class="font-Yekan text-white mr-2 hover:text-maincolor transition duration-300">صفحه نخست
              </router-link>
            </li>
            <li class="m-4">
              <i class="fa-solid fa-angle-left align-middle text-white"></i>
              <a href="" class="font-Yekan text-white mr-2 hover:text-maincolor transition duration-300">فرصت های
                شغلی</a>
            </li>
            <li class="m-4">
              <i class="fa-solid fa-angle-left align-middle text-white"></i>
              <router-link to="/Questions#box"
                           class="font-Yekan text-white mr-2 hover:text-maincolor transition duration-300">پرسش های متداول</router-link>
            </li>
            <li class="m-4">
              <i class="fa-solid fa-angle-left align-middle text-white"></i>
              <router-link to="/ContactUs"
                           class="font-Yekan text-white mr-2 hover:text-maincolor transition duration-300">ارتباط با
                ما</router-link>
            </li>
          </ul>
        </div>
        <div dir="rtl" class="flex-1">
          <img src="/src/assets/images/logo_avita_white.png" alt="Avita" class="w-[160px] mr-2">
          <p class="text-white mt-4 font-Yekan text-sm m-4 text-justify">لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم
            از
            صنعت
            چاپ و با
            استفاده از
            طراحان گرافیک است</p>
          <ul class="flex gap-2 mt-5">
            <li
                class="flex-1 text-white">
              <a href=""
                 class="w-[40px] h-[40px] rounded-[50%] flex justify-center items-center border border-white hover:text-black hover:bg-white transition duration-400">
                <i class="fa-brands fa-instagram text-2xl"></i>
              </a>
            </li>
            <li
                class="flex-1 text-white">
              <a href=""
                 class="flex justify-center items-center w-[40px] h-[40px] rounded-[50%] border border-white hover:text-black hover:bg-white transition duration-400">
                <i class="fa-brands fa-linkedin text-2xl"></i>
              </a>
            </li>
            <li
                class="flex-1 text-white">
              <a href=""
                 class="border border-white flex justify-center items-center w-[40px] h-[40px] rounded-[50%] hover:text-black hover:bg-white transition duration-400">
                <i class="fa-brands fa-square-x-twitter text-2xl"></i>
              </a>
            </li>
            <li
                class="flex-1 text-white">
              <a href=""
                 class="border border-white flex justify-center items-center w-[40px] h-[40px] rounded-[50%] hover:bg-white hover:text-black transition duration-400">
                <i class="fa-brands fa-facebook text-2xl"></i>
              </a>
            </li>
            <li
                class="flex-1 text-white">
              <a href=""
                 class="border border-white flex justify-center items-center w-[40px] h-[40px] rounded-[50%] hover:text-black hover:bg-white transition duration-400">
                <i class="fa-brands fa-telegram text-2xl"></i>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </footer>

  <div dir="rtl" class="h-25 bg-black/70">
    <div class="w-150 m-auto pt-3">
      <p class="text-center font-bold font-Yekan text-white">
        تمامی حقوق محفوظ و متعلق به سایت Avita می باشد.
        2025 <i class="fa-solid fa-copyright"></i> CopyRight
      </p>
        <h4 class="text-center mt-2 font-bold font-Yekan text-white">
          طراحی شده با <i class="fa-solid fa-heart text-red-500"></i> توسط <span class="font-Pinar">علیرضا
          نورانی</span>
        </h4>
    </div>
  </div>
</template>

<style scoped>

</style>