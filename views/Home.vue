<template>
  <div>
    <div>
      <h3>Todo</h3>
    </div>
    <button>Show Todo</button>
  </div>
  <div v-for="todo in todos" :key="todo.id">
    <Todoitems :todo="todo"/>
  </div>
</template>

<script setup>
import todoIteme from "@/components/Todoitems.vue"

const todos = [
  {
    id:1 ,
    title:"a" ,
    done:true
  }
  {
    id:2,
    title: "b",
    done:true
  }
]


import Todoitems from "@/components/Todoitems.vue";
</script>

<style lang="scss" scoped>

</style>