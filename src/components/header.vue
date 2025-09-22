<template>
  <header class="head">
    <nav class="nav">
      <h1 class="logo">لوگوی سایت</h1>
      <ul class="nav-links">
        <li>
          <a href="">خانه</a>
        </li>
        <li>
          <a href="">درباره ما</a>
        </li>
        <li>
          <a href="">تماس با ما</a>
        </li>
        <li>
          <a href="">نمونه کارها</a>
        </li>
        <li>
          <a href="">مشتریان</a>
        </li>
        <li>
          <a href="">قیمت ها</a>
        </li>
    
      </ul>
    </nav>
  </header>

</template>

<script setup>



</script>

<style  scoped>
.head{
  border: 1px solid red;
  background-color: #242424;
  
}

.nav{
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo{
  font-weight: bold;
   color: white;
}


</style>