<script setup>
import { onMounted } from "vue";
import { useUserStore } from "@/stores/useUserStore";
import { useOrderStore } from "@/stores/useOrderStore";
import AppNavigation from "@/components/AppNavigation.vue";
import Chat from "@/components/ChatPopup.vue";

const userStore = useUserStore();
const orderStore = useOrderStore();
// Initialize once when the app starts
onMounted( async () => {
   if (!userStore.categories.length) {
    try {
      await userStore.fetchCategories();
    } catch (err) {
      console.error("Error loading categories:", err);
    }
  }
  userStore.initialize();
orderStore.fetchProducts();

});
</script>

<template>
  <AppNavigation />
  <router-view />
     <Chat v-if="!userStore.isAdmin" />

</template>
