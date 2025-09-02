<script setup>
import FormInput from "@/composables/FormInput.vue";
import {ref, onMounted} from "vue";

const post = ref(null)
const error = ref(null)

const getPost = async () => {
  try {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts/1')
    if (!response.ok) throw new Error('خطا دریافت داده')
    const data = await response.json()
    post.value = data
  } catch (error) {
    error.value = error.message
  }
}

onMounted(()=>{
  getPost()
})
</script>

<template>
  <section class="m-1 shadow-sm">
    <div class="bg-[url('/src/assets/images/geometric.jpg')] w-full h-100 bg-cover rounded-t-lg"></div>
    <div class="min-h-40 flex rounded-b-xl">
      <div class="min-h-20 flex-1 text-center flex">
        <div class="flex-1 mt-5 flex flex-col">
          <i class="fa-solid fa-file-lines text-lg"></i>
          <span class="mt-3 text-xl font-bold">938</span>
          <span class="mt-3 text-gray-400">Posts</span>
        </div>
        <div class="flex-1 mt-5 flex flex-col">
          <i class="fa-solid fa-circle-user text-lg"></i>
          <span class="mt-3 text-xl font-bold">3,586</span>
          <span class="mt-3 text-gray-400">Followers</span>
        </div>
        <div class="flex-1 mt-5 flex flex-col">
          <i class="fa-solid fa-user-check text-lg"></i>
          <span class="mt-3 text-xl font-bold">2,659</span>
          <span class="mt-3 text-gray-400">Following</span>
        </div>
      </div>
      <div class="min-h-20 flex-1 relative">
        <div class="flex justify-center relative">
          <img src="/src/assets/images/customer_1.jpg" alt="prof"
               class="absolute -top-13 bg-gray-500 w-25 h-25 rounded-full">
        </div>
        <div
            class="flex flex-col justify-cente items-center absolute bottom-[40px] left-[167px]">
          <span class="font-bold text-xl">Mathew Anderson</span>
          <span class="mt-2">Designer</span>

        </div>
      </div>
      <div class="min-h-20 flex-1">
        <div>

        </div>
      </div>
    </div>
  </section>

  <section class="bg-gray-50 h-max m-1 mt-3 flex flex-wrap shadow-sm">

    <div class="w-1/2 min-h-80 p-2 shadow-lg bg-white rounded-md mb-2">
      <div dir="rtl" class="size-full">
        <h2 class="mb-1 font-bold font-Yekan"></h2>
        <div class="grid-cols-2">
          <div class="flex gap-4">
            <FormInput :label="'نام'" :wrapper-class="'w-full pr-1 mt-1'"/>
            <FormInput :label="'نام خانوادگی'" :wrapper-class="'w-full pl-1 mt-1'"/>
          </div>

          <div class="flex gap-4">
            <FormInput :label="'کشور'" :wrapper-class="'w-full pr-1 mt-1'"/>
            <FormInput :label="'شهر'" :wrapper-class="'w-full pl-1 mt-1'"/>
          </div>

          <div class="flex gap-4">
            <FormInput :label="'موقعیت مکانی'" :wrapper-class="'w-full pr-1 mt-1'"/>
            <FormInput :label="' کدپستی'" :wrapper-class="'w-full pl-1 mt-1'"/>
          </div>
          <div class="flex gap-4">
            <FormInput :label="'ایمیل'" :wrapper-class="'w-full pr-1 mt-1'"/>
            <FormInput :label="'گروه شغلی'" :wrapper-class="'w-full pl-1 mt-1'"/>
          </div>
          <div dir="rtl">
            <button type="submit"
                    class="text-white bg-black p-3 mt-4 mr-2 rounded-lg font-Yekan hover:bg-blue-500 transition duration-240 cursor-pointer">
              ذخیره
            </button>
          </div>
        </div>
      </div>
    </div>
    <div class="w-1/2 min-h-80 p-2">
      <div class="size-full">
        <div>
          <div dir="rtl" class="h-40 w-full relative bg-white shadow-sm rounded-md">
            <img src="/src/assets/images/teacher-6.jpg" alt=""
                 class="w-20 h-20 bg-gray-500 rounded-full absolute top-3 right-3">
            <h3 class="text-lg font-bold absolute right-25 top-3 w-70 p-1 font-Pinar">علیرضا نورانی</h3>
            <p class="absolute right-25 top-10 p-1 w-70 font-Yekan">طراح محصول</p>
            <a href="#"
               class="absolute bottom-10 right-26 font-bold hover:text-blue-500 transition duration-200 font-Yekan">تغییر
              آواتار
            </a>
          </div>
          <div>
            <div dir="rtl" class="p-2 shadow-sm bg-white mt-3 min-h-40 rounded-md">
              <h3 class="font-bold font-Yekan">زبان|منطقه زمانی</h3>
              <FormInput :label="'انتخاب زبان'" :wrapper-class="'mt-2 font-Yekan'"/>
              <FormInput :label="'انتخاب منطقه زمانی'" :wrapper-class="'mt-2 font-Yekan'"/>
              <div class="mt-5 w-1/2 m-auto flex justify-center">
                <button type="submit"
                        class="bg-black p-2 text-white font-Yekan w-1/2 ml-5 hover:text-white hover:bg-blue-500 transition duration-240 rounded-lg cursor-pointer">
                  ذخیره
                </button>
                <button type="submit"
                        class="p-2 w-1/2 bg-black text-white font-Yekan hover:text-white hover:bg-blue-500 transition duration-240 rounded-lg cursor-pointer">
                  انصراف
                </button>
              </div>
            </div>
          </div>
        </div>
        <div></div>
      </div>
    </div>
    <div class="w-1/2 min-h-40 ">
      <div dir="rtl" class="size-full shadow-sm bg-white mb-4 rounded-md">
        <div>
          <div>
            <h3 class="font-bold font-Yekan pt-2 pr-2">اطلاعات رمز عبور</h3>
            <div class="flex w-full gap-4">
              <FormInput :label="'رمز عبور فعلی *'" :wrapper-class="'w-full pr-1 mt-1'"/>
              <FormInput :label="'رمز عبور جدید'" :wrapper-class="'w-full pl-1 mt-1'"/>
            </div>
            <h3 class="mb-2 font-bold font-Yekan pr-2 pt-2 mt-3">برای تعریف رمز عبور جدید:</h3>
            <ul class="list-disc list-inside font-Yekan p-2 text-gray-400">
              <li>حداقل 8 کاراکتر وحداکثر 12 کاراکتر!</li>
              <li>حداقل یکی از حروف به شکل کوچک وارد شود!</li>
              <li>رمز عبور باید شامل یک حرف بزرگ باشد!</li>
            </ul>

            <button type="submit"
                    class="bg-black p-2 mr-2 text-white rounded-lg font-Yekan mt-5 hover:bg-blue-500 transition duration-240 cursor-pointer">
              ذخیره
            </button>
          </div>
        </div>
      </div>
    </div>
    <div class="bg-yellow-400q w-1/2 min-h-40 p-2">
      <div dir="rtl" class="size-full shadow-md bg-white rounded-md">
        <div>
          <h3 class="font-bold font-Yekan pr-2 pt-2">حساب های تیم</h3>
        </div>
        <div>
          <div class="flex items-center">
            <img src="/src/assets/images/michael-dam-mEZ3PoFGs_k-unsplash.jpg"
                 alt="" class="w-10 h-10 bg-gray-500 mr-4 mt-8 rounded-full">
            <div class="mr-4 mt-7">
              <p class="text-xl">Slack Account</p>
              <span class="text-gray-500">www.slack.com</span>
            </div>
            <a href="">
              <i class="fa-solid fa-link mr-15 mt-10"></i>
            </a>
            <button type="submit"
                    class="bg-black p-2 font-Yekan text-white mt-8 mr-15 rounded-lg hover:bg-blue-500 transition duration-240">
              حذف
              حساب
            </button>
          </div>

          <div class="flex items-center">
            <img src="/src/assets/images/60be164dded534692960126bf338886d4485e3a5faa28356f8f003a0168d52d0.jpg"
                 alt="" class="w-10 h-10 bg-gray-500 mr-4 mt-8 rounded-full">
            <div class="mr-4 mt-7">
              <p class="text-xl">Slack Account</p>
              <span class="text-gray-500">www.slack.com</span>
            </div>
            <a href="">
              <i class="fa-solid fa-link mr-15 mt-10"></i>
            </a>
            <button type="submit"
                    class="bg-black p-2 font-Yekan text-white mt-8 mr-15 rounded-lg hover:bg-blue-500 transition duration-240">
              حذف
              حساب
            </button>
          </div>
        </div>
      </div>
    </div>

  </section>
</template>

<style scoped>

</style>