<script setup>
import {reactive} from "vue";
import {generateFakePerson, generateFullAddress} from "@/Faker js/index.js";


const formData = reactive({
  firstName: "",
  lastName: "",
  age: "",
  nationalCode: "",
  phoneNumber: "",
  landLine: "",
  city: "",
  email: "",
  street: "",
  zip: "",
  state: "",
})

function autoFillForm() {
  Object.assign(formData, generateFakePerson());
  Object.assign(formData, generateFullAddress());
}
</script>

<template>
  <div>
    <form action="#">
      <input v-model="formData.firstName" placeholder="نام" class="border p-2 w-full rounded-lg m-2"/>
      <input v-model="formData.lastName" placeholder="نام خانوادگی" class="border p-2 w-full rounded-lg m-2">
      <input v-model="formData.age" placeholder="سن" class="border p-2 w-full rounded-lg m-2">
      <input v-model="formData.nationalCode" placeholder="کد ملی" class="border p-2 w-full rounded-lg m-2">
      <input v-model="formData.city" placeholder="شهر" class="border p-2 w-full rounded-lg m-2">
      <input v-model="formData.phoneNumber" placeholder="تلفن همراه" class="border p-2 w-full rounded-lg m-2">
      <input v-model="formData.landLine" placeholder="تلفن ثابت" class="border p-2 w-full rounded-lg m-2">
      <input v-model="formData.email" placeholder="ایمیل" class="border p-2 w-full rounded-lg m-2">
      <input v-model="formData.street" placeholder="ایمیل" class="border p-2 w-full rounded-lg m-2">
      <input v-model="formData.zip" placeholder="ایمیل" class="border p-2 w-full rounded-lg m-2">
      <input v-model="formData.state" placeholder="ایمیل" class="border p-2 w-full rounded-lg m-2">
    </form>

    <button @click.prevent="autoFillForm()" type="submit" class="btn btn-primary bg-amber-500 p-2 ml-2">
      ورود اطلاعات
    </button>
  </div>
</template>