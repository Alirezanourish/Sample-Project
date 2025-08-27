<template>
  <section dir="rtl" id="box" class="mb-5">
    <div class="h-163 flex">
      <div class="flex-1 p-6">
        <!-- Title -->
        <h3 class="font-Pinar text-center text-2xl mt-5 mb-5 relative">
          پرسش های متداول
          <span class="absolute top-9 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-purple-500"></span>
          <span class="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-purple-500 mt-1"></span>
        </h3>

        <!-- Description -->
        <p class="text-center font-Yekan text-gray-500">
          پاسخ پرسش های خود را در این قسمت پیدا کنید!
        </p>

        <!-- Accordion -->
        <div class="mt-6 space-y-4">
          <div
              v-for="(item, index) in questions"
              :key="index"
              class="border border-gray-300 rounded-md shadow-sm bg-gradient-to-br from-[#7757B7] to-[#CB79E1]/80"
          >
            <button
                @click="toggle(index)"
                class="w-full flex justify-between items-center p-4 font-Yekan font-bold text-right text-white hover:bg-white hover:text-secondery transition duration-300 cursor-pointer"
            >
              {{ item.question }}
              <svg
                  :class="{'rotate-180': activeIndex === index}"
                  class="w-4 h-4 transition-transform duration-200"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
            <transition
                name="accordion"
                @before-enter="beforeEnter"
                @enter="enter"
                @leave="leave"
                css
            >
              <div
                  v-show="activeIndex === index"
                  class="accordion-content"
              >
                <div class="pl-10 pr-4 pt-5 pb-5 text-sm text-black bg-[#f7f7f7] font-Yekan">
                  {{ item.answer }}
                </div>
              </div>
            </transition>
          </div>
        </div>
      </div>

      <!-- Right side image -->
      <div class="flex-1 bg-[url('src/assets/images/accordion_bg.webp')] bg-cover bg-center h-142"></div>
    </div>
  </section>

  <Footer/>
</template>

<script setup>
import { ref } from 'vue'
import Footer from "@/components/Layout/Footer.vue";

const questions = ref([
  {
    question: 'چگونه میتوانم ثبت نام کنم؟',
    answer: 'برای ثبت‌نام، روی دکمه ورود کلیک کرده و فرم را تکمیل نمایید.'
  },
  {
    question: 'هزینه استفاده از خدمات چقدر است؟',
    answer: 'بسته به نوع خدمات، هزینه‌ها متفاوت هستند. برای اطلاعات بیشتر با ما تماس بگیرید.'
  },
  {
    question: 'آیا امکان لغو اشتراک وجود دارد؟',
    answer: 'بله، در هر زمان می‌توانید اشتراک خود را از طریق پنل کاربری لغو کنید.'
  },
  {
    question: 'آیا امکان بازگرداندن کالا وجود دارد؟',
    answer: 'بله، تا ۷ روز پس از دریافت کالا می‌توانید درخواست بازگشت دهید، به شرطی که کالا استفاده نشده و در بسته‌بندی اصلی باشد'
  },
  {
    question: 'چگونه می‌توانم پروژه نرم‌افزاری خود را با اویتا آغاز کنم؟',
    answer: 'برای شروع همکاری کافی‌ست از طریق فرم تماس یا شماره تلفن درج‌شده در سایت با ما ارتباط بگیرید تا جلسه مشاوره اولیه تنظیم شود'
  },
  {
    question: 'اویتا چه نوع خدمات نرم‌افزاری ارائه می‌دهد؟',
    answer: 'شرکت اویتا در زمینه طراحی و توسعه نرم‌افزارهای سفارشی، اپلیکیشن‌های موبایل، سامانه‌های تحت وب و اتوماسیون سازمانی فعالیت می‌کند.'
  }
])

const activeIndex = ref(null)

const toggle = (index) => {
  activeIndex.value = activeIndex.value === index ? null : index
}

const beforeEnter = (el) => {
  el.style.height = '0'
}

const enter = (el) => {
  el.style.height = el.scrollHeight + 'px'
}

const leave = (el) => {
  el.style.height = '0'
}
</script>

<style>
.accordion-content {
  overflow: hidden;
  transition: height 0.3s ease-out;
}

.accordion-enter-active,
.accordion-leave-active {
  transition: height 0.3s ease;
  overflow: hidden;
}
</style>