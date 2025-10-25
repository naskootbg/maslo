<script setup>
import { computed, watch } from "vue";
import { useOrderStore } from "@/stores/useOrderStore";
import { useUserStore } from "@/stores/useUserStore";
import { useRoute } from "vue-router";
import Category from "@/components/Category.vue";

const userStore = useUserStore();
// const orderStore = useOrderStore();
  const route = useRoute();
const currentCategory = computed(() => {
  return userStore.bySlug(route.params.slug);
});


// (optional) watch for changes if you need to trigger side effects
watch(() => route.params.slug, (newSlug) => {
  console.log("Category changed to:", newSlug);
});

// function scrollToElement(elementId, offset = -50, delay = 100, maxAttempts = 20) {
//   let attempts = 0;

//   const tryScroll = () => {
//     const el = document.getElementById(elementId);
//     if (el) {
//       console.log(`✅ Found element #${elementId} after ${attempts} attempts`);

//       // ✅ wait a bit for layout to settle before measuring position
//       setTimeout(() => {
//         const elementPosition = el.getBoundingClientRect().top + window.scrollY;
//         const targetPosition = elementPosition + offset;

//         window.scrollTo({
//           top: targetPosition,
//           behavior: "smooth",
//         });

//         console.log(`🧭 Scrolled to #${elementId}`);
//       }, 50); // small delay (50–100ms usually fixes it)

//       return;
//     }

//     attempts++;
//     if (attempts < maxAttempts) {
//       setTimeout(tryScroll, delay);
//     } else {
//       console.warn(`❌ Element #${elementId} not found after ${maxAttempts} attempts`);
//     }
//   };

//   tryScroll();
// }



</script>

<template>
  <Category :category="currentCategory" />
</template>
<style scoped>
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

</style>
