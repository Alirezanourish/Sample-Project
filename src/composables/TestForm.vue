<script setup lang="ts">
import {ref, onMounted} from "vue";
import {generateFakePersonData, generateRandomJob, generateFullAddress , generateExpertGrounds} from
      '@/Faker js/index.js'

// import {generateFullAddress} from "@/Faker js/fakerLocation"
// import {generateRandomPosts} from "@/Faker js/fakerPosts"


// const form = ref({
//   city: "",
//   street: "",
//   state: "",
//   zip: "",
//   country: "",
//
// });
//
// const posts = ref({
//   id:"",
//   name: "",
//   email:"",
//   userName:"",
//   content:""
// });


const form =ref( generateFakePersonData());
const job = ref(generateRandomJob());
const address = ref(generateFullAddress());
const expert = ref(generateExpertGrounds());

onMounted(() => {
  form.value = generateFullAddress();
  job.value = generateRandomJob();
  address.value = generateFullAddress();
  expert.value = generateExpertGrounds();
});

function fillWithFakeData() {
  form.value = generateFakePersonData();
  job.value = generateRandomJob();
  address.value = generateFullAddress();
  expert.value = generateExpertGrounds();
}
</script>

<template>
  <section dir="ltr" class="min-h-60 flex gap-2 justify-center items-center p-2">
    <div class="w-full">
      <form action="#" class="border-green-400 border">
        <input v-model="form.firstName" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
        <input v-model="form.lastName" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
        <input v-model="form.age" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
        <input v-model="form.maritalStatuses" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
        <input v-model="form.nationalCode" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
        <input v-model="form.phoneNumber" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
        <input v-model="form.landLine" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
        <input v-model="form.deathDate" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
        <input v-model="form.birthDay" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
        <input v-model="form.lifeStatus" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
      </form>
    </div>
    <div class="w-full">
      <form action="#" class="border-red-600 border">
        <input v-model="job.jobTitle" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
        <input v-model="job.jobArea" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
        <input v-model="job.jobDescriptor" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
        <input v-model="job.jobType" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
        <input v-model="job.jobTitlePattern" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
        <input v-model="job.eCode " type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
      </form>
    </div>
    <div class="w-full">
      <form action="#" class="border-orange-400 border">
        <input v-model="address.country" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
        <input v-model="address.state" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
        <input v-model="address.city" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
        <input v-model="address.street" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
        <input v-model="address.zip" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
      </form>
    </div>
  <div class="w-full">
      <form action="#" class="border-purple-900 border">
        <input v-model="expert.drug" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
        <input v-model="expert.car" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
        <input v-model="expert.food" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
        <input v-model="expert.passway" type="text" class="form-control bg-blue-400 p-2 m-2 w-60"/>
        <img :src="expert.profile" alt="#" class="w-12 h-12 rounded-full bg-fixed mb-2 ml-2">
      </form>
    </div>
  </section>

  <button type="button" @click="fillWithFakeData" class="bg-blue-600 text-white p-2 rounded mt-4 ml-3">پر کردن
    فرم</button>
</template>

<style scoped>

</style>