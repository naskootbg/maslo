<script setup>
import { ref } from "vue";
import { doPost } from "@/api/rest";

const fbToken = ref("");
const message = ref("");

async function loginWithFacebook() {
  try {
    const res = await doPost("auth/facebook-login", fbToken.value, {
      headers: { "Content-Type": "application/json" },
    });
    localStorage.setItem("token", res.data.token);
    message.value = "Facebook login successful!";
  } catch (err) {
    message.value = "Invalid Facebook token.";
  }
}
</script>

<template>
  <div class="auth-container">
    <h2>Facebook Login</h2>
    <input v-model="fbToken" placeholder="Paste Facebook Access Token" />
    <button @click="loginWithFacebook">Login</button>
    <p>{{ message }}</p>
  </div>
</template>
