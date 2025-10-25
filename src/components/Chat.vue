<script setup>
import { ref, nextTick, watch, onMounted } from "vue";
import * as signalR from "@microsoft/signalr";

const props = defineProps({
  roomId: { type: String, required: true },
});
// onMounted(() => {
//   // Auto-connect returning users
//   if (username.value && localStorage.getItem("chatName")) {
//     startConnection();
//   }
// });

const connection = new signalR.HubConnectionBuilder()
  .withUrl("https://maslo1.com/api/chathub")
  .configureLogging(signalR.LogLevel.Information)
  .withAutomaticReconnect()
  .build();

const username = ref(localStorage.getItem("chatName") || "");
const email = ref(localStorage.getItem("chatEmail") || "");
const phone = ref(localStorage.getItem("chatPhone") || "");

const messageText = ref("");
const messages = ref([]);
const connected = ref(false);
const adminTyping = ref("");
const chatBox = ref(null);
async function startConnection() {
  if (!username.value.trim()) {
    alert("Моля, въведете Вашето име за да започнем");
    return;
  }

  try {
    await connection.start();
    console.log("✅ Connected to SignalR hub.");

    await connection.invoke(
      "JoinRoom",
      props.roomId,
      username.value,
      email.value,
      phone.value
    );

    connected.value = true;

    // store info for next visit
    localStorage.setItem("chatName", username.value);
    localStorage.setItem("chatEmail", email.value);
    localStorage.setItem("chatPhone", phone.value);
  } catch (err) {
    console.error("❌ Connection failed:", err);
    setTimeout(startConnection, 3000);
  }
}

// 📨 incoming messages
connection.on("ReceiveMessage", async (user, message) => {
  messages.value.push({ user, message });
  await nextTick();
  scrollToBottom();

  // 🔊 play sound when admin replies
  if (user === "Admin") {
    try {
      new Audio("/sounds/notify.mp3").play();
    } catch {}
  }
});

// 📜 load history
connection.on("LoadHistory", async (history) => {
  messages.value = history.map((h) => ({ user: h.user, message: h.message }));
  await nextTick();
  scrollToBottom();
});

// ✍️ admin typing indicator
connection.on("AdminTyping", (admin, text) => {
  if (text) adminTyping.value = `${admin} пише...`;
  else adminTyping.value = "";
});

function sendMessage() {
  if (!connected.value || !messageText.value.trim()) return;
  connection.invoke(
    "SendMessageToRoom",
    props.roomId,
    username.value,
    messageText.value
  );
  messageText.value = "";
}

// 🧠 send typing updates
watch(messageText, (val) => {
  if (!connected.value) return;
  connection.invoke("UserTyping", props.roomId, username.value, val);
});

function scrollToBottom() {
  if (chatBox.value)
    chatBox.value.scrollTop = chatBox.value.scrollHeight;
}
</script>

<template>
  <div class="chat">
    <!-- <h3>💬 Support Chat</h3> -->

    <!-- Step 1: Join Form -->
    <div v-if="!connected" class="join-form">
      <label>Име:<input v-model="username" placeholder="Вашето име" required /></label>
      <label>Email:<input v-model="email" placeholder="не е задължително" /></label>
      <label>Телефон:<input v-model="phone" placeholder="не е задължително" /></label>
      <button @click="startConnection">Start Chat</button>
    </div>

    <!-- Step 2: Chat Window -->
    <div v-else>
      <div ref="chatBox" class="chat-box">
        <div
          v-for="(msg, i) in messages"
          :key="i"
          :class="['message', { mine: msg.user === username }]"
        >
          <strong>{{ msg.user }}:</strong> {{ msg.message }}
        </div>
        <div v-if="adminTyping" class="typing">{{ adminTyping }}</div>
      </div>

      <div class="chat-input">
        <textarea
          v-model="messageText"
          @keyup.enter="sendMessage"
          placeholder="Въведете Вашето съобщение..."
        ></textarea>
        <button @click="sendMessage">Изпрати</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.chat {
  width: 100%;
  max-width: 800px;
  margin: 1rem auto;
  background: #f9f9f9;
  border-radius: 12px;
  padding: 1rem;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
}
.chat h3 {
  text-align: center;
  margin-bottom: 0.75rem;
}
.chat-box {
  flex: 1;
  min-height: 300px;
  max-height: 50vh;
  overflow-y: auto;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #fff;
  scroll-behavior: smooth;
  width: 85%;
}
.message {
  margin: 5px 0;
  padding: 8px 12px;
  background: #efefef;
  border-radius: 8px;
  width: fit-content;
  word-break: break-word;
}
.mine {
  background: #d4f3d3;
  margin-left: auto;
}
.typing {
  font-style: italic;
  color: #666;
  margin-top: 6px;
  font-size: 14px;
  opacity: 0.9;
}
.chat-input {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
flex-direction: column;
    width: 90%;
}
textarea {
    padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 16px;
}
input {

  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 16px;
}
button {
  background: #007bff;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.2s;
}
button:hover {
  background: #0056b3;
}
.join-form {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 85%;
}
.join-form input {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 8px;
}
.join-form button {
  margin-top: 0.5rem;
  width: 100%;
margin-left: 0.5rem;
}
@media (max-width: 600px) {
  .chat {
    max-width: 90%;
    margin: 0;
    height: 100vh;
    border-radius: 0;
    box-shadow: none;
  }
  .chat-box {
    max-height: calc(100vh - 230px);
    margin-right: 0;
    width: 97%;
  }
  .chat-input {
    flex-direction: column;
    width: 100%;
  }

  button {
    width: 100%;
  }
}
</style>
