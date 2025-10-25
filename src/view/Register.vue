<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { registerUser } from "@/api/AuthService";

const router = useRouter();
const username = ref("");
const password = ref("");
const message = ref("");


function goTo(path) {
  router.push(path);

}
async function doRegister() {
  try {
    await registerUser(username.value, password.value);
    message.value = "Registered successfully!";
    // ✅ redirect to login page
    setTimeout(() => router.push("/login"), 1000);
  } catch (err) {
    console.error("Register error:", err);
    message.value = err.response?.data || "Registration failed!";
  }
}
</script>

<template>
  <div class="auth-container">
    <h2>Регистрация</h2>
    <input v-model="username" placeholder="Потребителско Име" />
    <input v-model="password" type="password" placeholder="Парола" />
    <button @click="doRegister">Регистрация</button>
    Вече имам регистрация:
    <button @click="goTo('/login')">Към Вход</button>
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
