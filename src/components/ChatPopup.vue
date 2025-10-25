<script setup>
import { ref } from "vue";
import UserChat from "@/components/Chat.vue"; // your existing working chat component
const hideBubble = ref(false);
const showChat = ref(false);
function toggleChat() {
  showChat.value = !showChat.value;
  hideBubble.value = true;
}
</script>

<template>
  <div class="chat-popup">
    <!-- 💬 Floating Chat Button -->
   <div class="bubble-effect" v-if="!showChat" @click="toggleChat">
  <button class="chat-button"><i class="fa-solid fa-comment-dots"></i></button>


  <span class="pulse-ring"></span>
  <span class="pulse-ring delay"></span>

</div>

    <!-- Chat Window -->
    <transition name="slide-up">
      <div v-if="showChat" class="chat-window">
        <div class="chat-header">
          <span class="chat-title">Чат с Експерт</span>
          <button class="close-btn" @click="toggleChat">✖</button>

        </div>

        <!-- 🧠 Inner chat component -->
        <UserChat :room-id="'public'" />
      </div>


    </transition>
 <!-- 💭 Comic-style bubble text -->
  <div v-if="!hideBubble" class="bubble-text"><span class="close-bub" onclick="this.parentElement.style.display='none'"><i class="fa-solid fa-square-xmark"></i></span><img src="/operator.png" alt="operator"><p><span class="bubhead">Нужда от помощ?</span><br/>Нашият състав е винаги<br/> готов да помогне!</p></div>

  </div>
</template>

<style scoped>
.bubhead{
  font-size: 1.2rem;
  margin-right: 1rem;
}
.close-bub {
  position: absolute;
  top: 1px;
  right: 10px;
  background: transparent;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: #ffffff;
  transition: color 0.2s;
}
.bubble-text img{
  width: 60px;
  height: 60px;
  margin: 1rem;
  border-radius: 50%;
}
.chat-popup {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 9999;
}

/* 🎨 Bubble wrapper */
.bubble-effect {
  position: relative;
  display: inline-block;
}

/* 💬 Floating Button */
.chat-button {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, #000000, #393a3a);
  color: white;
  border: none;
  font-size: 28px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.25);
  cursor: pointer;
  z-index: 2;
  position: relative;
  transition: transform 0.3s ease;
}
.chat-button:hover {
  transform: scale(1.1);
}

/* ✨ Soft glowing pulse behind the button */
.pulse-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: black;
  transform: translate(-50%, -50%) scale(1);
  animation: pulse 2s infinite;
  z-index: 1;
}
.pulse-ring.delay {
  animation-delay: 1s;
}

/* 💨 Pulse animation */
@keyframes pulse {
  0% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 0.8;
  }
  100% {
    transform: translate(-50%, -50%) scale(2);
    opacity: 0;
  }
}

/* 💬 Chat Window */
.chat-window {
  position: fixed;
  bottom: 90px;
  right: 20px;
  width: 350px;
  height: 580px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

/* Header (contains close button) */
.chat-header {
  background: linear-gradient(135deg, #007bff, #00bfff);
  color: white;
  padding: 10px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.chat-title {
  font-weight: 600;
  font-size: 16px;
}
.close-btn {
  background: none;
  border: none;
  color: white;
  font-size: 20px;
  cursor: pointer;
  line-height: 1;
}

/* 📱 Responsive for Mobile */
@media (max-width: 600px) {
  .chat-window {
    bottom: 0;
    right: 0;
    width: 100vw;
    height: 100vh;
    border-radius: 0;
  }

  .chat-header {
    padding: 12px 20px;
    font-size: 18px;
  }

  .close-btn {
    font-size: 26px;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 50%;
    width: 36px;
    height: 36px;
    text-align: center;
  }
}

/* ✨ Slide animation */
.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.3s ease;
}
.slide-up-enter-from,
.slide-up-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

/* 🗨️ Speech bubble text */
.bubble-text {
  position: absolute;
  right: 80px;
  bottom: 15px;
  background: #648000;
  color: white;
  font-weight: 600;
  border-radius: 20px;
  padding: 8px 14px;
  font-size: 14px;
  line-height: 1.2;
  box-shadow: 0 4px 8px rgba(0,0,0,0.15);
  white-space: nowrap;
  animation: floatText 4s ease-in-out infinite;
  display: flex;
}

/* Tail of the bubble */
.bubble-text::after {
  content: "";
  position: absolute;
  right: -4px;
  bottom: 12px;
  width: 16px;
  height: 16px;
background: #648000;
  transform: rotate(45deg);
  box-shadow: 2px 2px 4px rgba(0,0,0,0.05);
}

/* Gentle up-and-down motion */
@keyframes floatText {
  0%,100% { transform: translateY(0); }
  50% { transform: translateY(-3px); }
}

/* 📱 Hide the text bubble on small screens */
@media (max-width: 600px) {
  .bubble-text {
    display: none;
  }
}

</style>
