<template>
  <section class="mb-10 mt-10">
    <div>
      <h2
          class="text-center mt-5 relative text-3xl font-Pinar before:content-[''] before:absolute before:w-31 before:h-[3px] before:bg-purple-500 before:-bottom-2 before:left-224 after:content-[''] after:absolute after:w-11 after:h-[3px] after:bg-purple-500 after:-bottom-4 after:left-235">
        ! اعضای تیم ما</h2>
    </div>

    <div class="min-h-120 mt-10 relative">
      <Swiper-container slides-per-view="4" speed="500" loop="true" css-mode="true"
                        space-between="30" :modules="[Autoplay , EffectCards ,Pagination , Navigation]"
                        :autoplay="{ delay: 5000 }" nanigation
                        effect="" :pagination="{ type: 'bullets' }" :navigation="{
    nextEl: '.custom-next',
    prevEl: '.custom-prev'
    }"
                        class="swiper-container">
        <swiper-slide class="swiper-slide">
          <img src="/src/assets/images/team_1.png" alt="">
          <h3>احمد بادپی</h3>
          <p>مدیر پروژه</p>
        </swiper-slide>
        <swiper-slide class="swiper-slide">
          <img src="/src/assets/images/team_2.png" alt="">
          <h3>مرتضی قربانعلی زاده</h3>
          <p>توسعه دهنده فرانت اند</p>
        </swiper-slide>
        <swiper-slide class="swiper-slide">
          <img src="/src/assets/images/team_3.png" alt="">
          <h3>محمد میرعلی</h3>
          <p>طراح صفحه کاربری</p>
        </swiper-slide>
        <swiper-slide class="swiper-slide">
          <img src="/src/assets/images/team_4.jpg" alt="">
          <h3>محمدرضا چاووشی پور</h3>
          <p>توسعه دهنده بک اند</p>
        </swiper-slide>
        <swiper-slide class="swiper-slide">
          <img src="/src/assets/images/teacher-1.jpg" alt="">
          <h3>سامان امیری</h3>
          <p>مدیر منابع انسانی</p>
        </swiper-slide>
        <swiper-slide class="swiper-slide">
          <img src="/src/assets/images/teacher-2.jpg" alt="">
          <h3>نرگس محمدی</h3>
          <p>کارشناس بازاریابی</p>
        </swiper-slide>
        <swiper-slide class="swiper-slide">
          <img src="/src/assets/images/teacher-3.jpg" alt="">
          <h3>وحید مومن</h3>
          <p>مسئول روابط عمومی</p>
        </swiper-slide>
        <swiper-slide class="swiper-slide">
          <img src="/src/assets/images/teacher-4.jpg" alt="">
          <h3>آیدا حسینی</h3>
          <p>تحلیلگر مالی</p>
        </swiper-slide>
      </Swiper-container>
      <div class="custom-next">
        <i class="fa-solid fa-angles-right"></i>
      </div>
      <div class="custom-prev">
        <i class="fa-solid fa-angles-left"></i>
      </div>

    </div>
  </section>
</template>

<script setup>
import {register} from 'swiper/element/bundle';
import {Autoplay} from "swiper/modules";
import {EffectCards} from 'swiper/modules';
import {Pagination, Navigation} from 'swiper/modules';

register();
import 'swiper/element/css/navigation';
import 'swiper/element/css/pagination';
import 'swiper/element/css/autoplay';
import 'swiper/element/css/effect-cards';

</script>

<style scoped>

.swiper-container {
  width: 80rem;
  min-height: 22rem;
  margin: 0 auto;
  position: relative;
  overflow: hidden !important;
  z-index: 9;
}

.swiper-slide {
  margin-bottom: 50px;
  margin-top: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  width: max-content !important;
  transition: all 0.3s;
  box-shadow: rgb(38, 57, 77) 0px 20px 30px -10px;
  border-radius: 0 0 15px 15px;
}

.swiper-slide img {
  width: 300px;
  height: 300px;
  border-radius: 15px 15px 0 0;
}

.swiper-slide h3 {
  font-family: "Yekan", sans-serif;
  font-size: 22px;
  font-weight: bold;
  margin-top: 5px;
}

.swiper-slide p {
  font-size: 18px;
  font-family: "Yekan", sans-serif;
  font-weight: bold;
  margin-top: 5px;
  color: #7952b3;
  margin-bottom: 10px;
}

.swiper-slide:hover {
  scale: 103%;
}

.custom-prev, .custom-next {
  position: absolute;
  top: 40%;
  font-size: 20px;
  color: #fff;
  background-color: #cb79e1;
  padding: 20px;
  cursor: pointer;
  transition: transform 0.3s ease;
  border-radius: 50%;
  z-index: 10;
  transition: all 0.3s;
}

.custom-prev {
  left: 40px;
}

.custom-next {
  right: 40px;
}

.custom-prev:hover, .custom-next:hover {
  background-color: #7952b3;
  transform: scale(1);
}
</style>