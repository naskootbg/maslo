<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { loginUser } from "@/api/AuthService";
import { useUserStore } from "@/stores/useUserStore";

const router = useRouter();
const userStore = useUserStore();

const username = ref("");
const password = ref("");
const message = ref("");

async function doLogin() {
  try {
    const res = await loginUser(username.value, password.value);
    if (res.token) {
      userStore.login(res.token); // update store
      message.value = "Успешен вход!";
      await router.push("/m/profile"); // ✅ redirect to home
    } else {
      message.value = "Неуспешен вход!";
    }
  } catch (err) {
    console.error("Login error:", err);
    message.value = err.response?.data || "Грешно потребителско име или парола!";
  }
}

function goTo(path) {
  router.push(path);

}
</script>

<template>
  <div class="auth-container">
    <h2>Вход</h2>
    <input v-model="username" placeholder="Потребителско име" />
    <input v-model="password" type="password" placeholder="Парола" />
    <button @click="doLogin">Вход</button>
    Или
    <button @click="goTo('register')">Регистрация</button>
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
