<script setup>
import { ref, onMounted } from "vue";
import { editProfile } from "@/api/AuthService";
import { useUserStore } from "@/stores/useUserStore";
import { useRouter } from "vue-router";


const router = useRouter();
const userStore = useUserStore();

const username = ref("");
const password = ref("");
const message = ref("");
onMounted(async () => {
if(!userStore.isLogged)
await router.push("/login");
if(userStore.isAdmin)
await router.push("/admin");
  });
async function updateProfile() {
  try {
    await editProfile(username.value, password.value);
    message.value = "Profile updated successfully!";
  } catch (err) {
    message.value = err.response?.data || "Update failed!";
  }
}
</script>

<template>
  <div v-if="userStore.isLogged" class="auth-container">
    <h2>Edit Profile</h2>
    <input v-model="username" placeholder="New Username" />
    <input v-model="password" type="password" placeholder="New Password" />
    <button @click="updateProfile">Save</button>
    <p>{{ message }}</p>
  </div>
</template>

<style scoped>
.auth-container {
  max-width: 300px;
  margin: 40px auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
</style>
