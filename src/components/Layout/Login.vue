<script setup>
import {ref} from "vue";
import { Field, ErrorMessage } from 'vee-validate';

const isFocused = ref(false)
</script>

<template>
  <section
      class="bg-[url('/src/assets/images/gradient.jpg')] bg-cover bg-position-[50%] opacity- bg-blend-multiply h-screen animate__animated animate__fadeInDown">
    <div class="min-h-80 flex justify-center items-center p-20 flex-col">
      <router-link to="/" class="w-50 flex mb-3">
        <img src="/src/assets/images/logo_avita_white.png" alt="">
      </router-link>
      <div>
        <div class="p-4 bg-white w-120 rounded-md">
          <h2 class="text-black text-xl font-Pinar font-bold text-center mb-7">ورود به سايت</h2>
          <form action="#" class="mt-3">
            <div>
              <label for="email" class="font-bold font-Yekan text-right block mb-2">آدرس ايميل</label>
              <field
                  name="email"
                  type="email"
                  id="email"
                  @focus="isFocused = true"
                  @blur="isFocused = false"
                  class="w-full bg-gray-400/30 border border-gray-400 p-2 rounded-xl font-bold font-Yekan text-right focus:border-maincolor focus:outline focus:outline-maincolor focus:border-1"
                  placeholder="لطفا آدرس ايميل خود را وارد كنيد" required
              />

              <ErrorMessage v-slot="{ message }">
                <p v-if="message && isFocused" class="text-red-500 text-sm mt-1 transition-opacity duration-300"> {{ message }}
                </p>
              </ErrorMessage>

            </div>
            <div>
              <label for="password" class="font-bold font-Yekan block mb-2 mt-2 text-right">رمز عبور</label>
              <input type="password" name="password" id="password"
                     class="font-bold font-Yekan text-right p-2 w-full bg-gray-400/30 border border-gray-400 rounded-xl focus:border-maincolor focus:outline focus:outline-maincolor focus:border-1"
                     placeholder="رمز عبور خود را وارد كنيد" required>
            </div>
            <div class="flex justify-between items-center mt-5">
              <div class="flex items-center">
                <div class="flex items-center">
                  <input type="checkbox" id="remember" aria-describedby="Remember"
                         class="bg-gray-500/50 border border-gray-500 rounded-lg w-5 h-4 cursor-pointer">
                </div>
                <div>
                  <label for="remember" class="font-bold font-Yekan ml-2">مرا به خاطر بسپار</label>
                </div>
              </div>
              <a href="" class="font-bold font-Yekan">بازيابي رمز عبور</a>
            </div>
            <button type="submit"
                    class="bg-maincolor w-full p-2 mt-4 text-white font-bold font-Yekan cursor-pointer rounded-xl hover:bg-secondery transition duration-240">ورود
              به
              حساب
            </button>
            <p class="text-center my-3">
              <router-link to="/Register" class="font-bold font-Yekan text-purple-500">حساب كاربري نداريد؟</router-link>
            </p>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>

</style>