<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  end: Number,
  label: String,
  icon: String,
  duration: {
    type: Number,
    default: 3500
  }
})

const displayedNumber = ref(0)
const counterRef = ref(null)
let observer = null
let hasAnimated = false

function animateCounter() {
  const startTime = performance.now()

  const animate = (currentTime) => {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / props.duration, 1)
    displayedNumber.value = Math.floor(props.end * progress)

    if (progress < 1) {
      requestAnimationFrame(animate)
    }
  }

  requestAnimationFrame(animate)
}

onMounted(() => {
  observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !hasAnimated) {
      hasAnimated = true
      animateCounter()
    }
  }, { threshold: 0.5 })

  if (counterRef.value) {
    observer.observe(counterRef.value)
  }
})

onBeforeUnmount(() => {
  if (observer && counterRef.value) {
    observer.unobserve(counterRef.value)
  }
})
</script>

<template>
  <div ref="counterRef" class="text-center">
    <i :class="['fa-solid fa-download text-5xl' , 'text-secondery']"></i>

    <h2 class="text-5xl mt-[37px] mb-[37px] text-white">
      {{ displayedNumber }}
    </h2>

    <h4 class="text-white font-bold font-Yekan mt-6">{{ label }}</h4>
  </div>
</template>

<style scoped>
h2 {
  font-family: "B Titr", sans-serif;
}
</style>