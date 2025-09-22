<script setup>
import Header from "@/components/Layout/Header.vue";
import Footer from "@/components/Layout/Footer.vue";
import Article from "../views/Article.vue";

import AnimatedStat from "@/components/common/AnimatedStat.vue";
import CommentSection from "../views/CommentSection.vue";
import Team from "../views/Team.vue";

</script>

<template>
  <Header/>
  <Team/>
  <Article/>
  <CommentSection/>
  <div class="h-[450px] bg-[url('/src/assets/images/teamwork.jpg')] bg-cover bg-fixed bg-top relative">
    <div id="over" class="absolute w-full h-full z-1">
      <div class="flex justify-around items-center m-[150px] min-h-[190px]">
        <AnimatedStat :end="256" label="دریافت فایل" icon="fa-download"/>
        <AnimatedStat :end="8543" label="خط کد" icon="fa-code"/>
        <AnimatedStat :end="3569" label="مشتریان راضی" icon="fa-heart"/>
        <AnimatedStat :end="564" label="پروژه‌های انجام‌شده" icon="fa-chart-pie"/>
      </div>
    </div>
  </div>

  <Footer/>
</template>

<style scoped>
h2 {
  font-family: "B Titr", sans-serif;
}

#over {
  background-color: rgba(0, 0, 0, 0.7);
}
</style>