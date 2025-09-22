<script setup>

</script>

<template>
  <section dir="rtl"
           class="bg-[url('/src/assets/images/gradient.jpg')] bg-cover bg-position-[50%] opacity- bg-blend-multiply h-screen animate__animated animate__fadeIn">
    <div class="min-h-80 flex justify-center items-center p-5 flex-col">
      <router-link to="/" class="w-50 flex mb-2">
        <img src="/src/assets/images/logo_avita_white.png" alt="">
      </router-link>
      <div class="p-4 bg-white w-150 rounded-md">
        <h2 class="text-black text-xl font-Pinar font-bold text-center mb-10">ثبت نام در سایت</h2>
        <form action="#" class="mt-3">
          <div class="flex justify-between mb-11">
            <div>
              <div>
                <label for="label" class="block font-bold font-Yeksn text-right">نام</label>
                <input type="text" name="first-name" placeholder="نام خود را وارد کنید"
                       class="w-[260px] bg-gray-400/30 mt-2 text-right text-sm p-3 font-bold font-Yekan rounded-md focus:border-maincolor focus:outline focus:outline-maincolor focus:border-1"
                       required>
              </div>
            </div>
            <div>
              <div>
                <label for="label" class="block font-bold font-Yekan text-right">نام خانوادگی</label>
                <input type="text" name="last-name" placeholder="نام خانوادگی خود را وارد کنید"
                       class="w-[260px] bg-gray-400/30 mt-2 text-right text-sm p-3 font-bold font-Yekan rounded-md focus:border-maincolor focus:outline focus:outline-maincolor focus:border-1"
                       required>
              </div>
            </div>
          </div>
          <div class="flex gap-12 mb-11">
            <div>
              <div>
                <label for="birthday" class="font-bold font-Yekan">تاریخ تولد</label>
              </div>
              <div class="relative mt-2 mb-2">
                <input type="date" name="birthday"
                       class="w-[260px] bg-gray-400/30 p-3 rounded-md focus:border-maincolor focus:outline focus:outline-maincolor focus:border-1">
                <!--                <i class="fa-solid fa-calendar-days absolute left-[18px] top-[30%]"></i>-->
              </div>
            </div>
            <div>
              <div class="mb-2">
                <label for="" class="font-bold font-Yekan">جنسیت</label>
              </div>
              <div class="flex">
                <label
                    class="font-bold font-Yekan pr-1 cursor-pointer ml-4 relative flex items-center w-15 justify-between">مرد
                  <input type="radio" name="gender" value="male" class="h-[20px] w-[20px] bg-gray-400/30">
                </label>
                <label
                    class="font-bold font-Yekan relative pr-1 cursor-pointer flex items-center w-15 justify-between">زن
                  <input type="radio" name="gender" value="female"
                         class="font-bold font-Yekan h-[20px] w-[20px] bg-gray-400/30">
                </label>
              </div>
            </div>
          </div>
          <div class="flex justify-between">
            <div class="">
              <div>
                <label for="email" class="block mb-2 font-bold font-Yekan">آدرس ایمیل</label>
                <input type="email" name="email"
                       class="bg-gray-400/30 w-[260px] p-3 rounded-md font-bold font-Yekan focus:border-maincolor focus:outline focus:outline-maincolor focus:border-1"
                       placeholder="لطفا آدرس ایمیل خود را وارد کنید">
              </div>
            </div>
            <div>
              <label for="tel" class="block mb-2 font-bold font-Yekan">شماره همراه</label>
              <input type="tel" name="phone" pattern="09[0-9]{9}" inputmode="numeric" required
                     placeholder="09**-***-****"
                     class="bg-gray-400/30 w-[260px] p-3 rounded-md focus:border-maincolor focus:outline focus:outline-maincolor focus:border-1">
            </div>
          </div>
          <div>
            <div class="w-full flex justify-center mt-6">
              <button type="submit"
                      class="bg-maincolor w-[30%] p-2 mt-4 text-white font-bold font-Yekan cursor-pointer rounded-xl hover:bg-secondery transition duration-200">ایجاد حساب</button>
            </div>
            <p class="font-bold font-Yekan text-center mt-3">
              <router-link to="/Login">حساب کاربری دارم!</router-link>
            </p>
          </div>
        </form>
      </div>

    </div>

  </section>
</template>

<style scoped>

</style>