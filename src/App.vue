<template>

  <div id="app">

   <router-view/>
<!--  <Profile/>-->
<!-- <TestForm/> -->
     <!-- <TestForm2/> -->
  </div>


</template>

<script setup>
import {ref} from "vue";
import CartPage from "../views/services/CartPage.vue";
import CartIcon from "@/components/Layout/CartIcon.vue";
import Profile from "@/composables/Profile.vue";
import TestForm from "@/composables/TestForm.vue";
import TestForm2 from "@/composables/TestForm2.vue";



const showOverlay = ref(false);


</script>


<style scoped>


</style>