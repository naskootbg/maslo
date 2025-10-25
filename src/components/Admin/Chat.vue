<script setup>
import { ref, onMounted, nextTick, watch } from "vue";
import { doGet, doPost } from "@/api/rest";
import * as signalR from "@microsoft/signalr";

const rooms = ref([]);
const messages = ref([]);
const selectedRoom = ref(null);
const adminName = "Admin";
const newMessage = ref("");
const userTyping = ref("");
const chatBox = ref(null);

// 🔔 Sound for new messages
const audio = new Audio("/sounds/notify.mp3");
audio.volume = 0.7;

// ✅ SignalR setup
const connection = new signalR.HubConnectionBuilder()
  .withUrl("https://maslo1.com/api/chathub", {
    accessTokenFactory: () => localStorage.getItem("token"),
  })
  .configureLogging(signalR.LogLevel.Information)
  .withAutomaticReconnect()
  .build();

// --- SignalR Handlers ---

// 📨 When a new message is received
connection.on("ReceiveMessage", async (user, message) => {
  messages.value.push({ user, message });
  await nextTick();
  scrollToBottom();

  // 🔊 Play sound if it's from user (not admin)
  if (user !== adminName) {
    try {
      await audio.play();
    } catch (err) {
      console.warn("Autoplay blocked:", err);
    }
  }
});

// 🧠 User typing event
connection.on("UserTyping", (user, text) => {
  userTyping.value = text ? `${user} is typing: “${text}”` : "";
});

// 🔔 Real-time unread updates from backend
connection.on("RoomUnreadChanged", (roomId, hasUnread, sender) => {
  const room = rooms.value.find(r => r.roomId === roomId);
  if (room) {
    room.hasUnread = hasUnread;
    // 🔊 Play sound only if message came from user and not the opened room
    if (hasUnread && sender !== adminName && selectedRoom.value !== roomId) {
      try { audio.play(); } catch (err) { console.warn("Sound blocked:", err); }
    }
  }
});

// --- Methods ---

async function loadRooms() {
  rooms.value = await doGet("admin/rooms");
}

async function openRoom(roomId) {
  selectedRoom.value = roomId;
  messages.value = await doGet("admin/room/" + roomId);

  if (connection.state !== "Connected") await connection.start();
  await connection.invoke("JoinRoom", roomId, adminName, null, null);

  // ✅ Mark as read in backend and UI
  await doPost(`admin/mark-read/${roomId}`, {});
  const room = rooms.value.find(r => r.roomId === roomId);
  if (room) room.hasUnread = false;
}

function sendMessage() {
  if (!selectedRoom.value || !newMessage.value.trim()) return;
  connection.invoke("SendMessageToRoom", selectedRoom.value, adminName, newMessage.value);
  newMessage.value = "";
}

watch(newMessage, (val) => {
  if (!selectedRoom.value || !connection) return;
  connection.invoke("AdminTyping", selectedRoom.value, adminName, val);
});

function scrollToBottom() {
  if (chatBox.value) chatBox.value.scrollTop = chatBox.value.scrollHeight;
}

async function clearChat() {
  await doPost("admin/clear", "");
  location.reload();
}

// --- Lifecycle ---
onMounted(async () => {
  await connection.start();
  loadRooms();
});
</script>

<template>
  <div class="admin-chat">
    <aside class="rooms">
      <h3>
        💬 Active Rooms
        <i @click="clearChat" class="fa fa-trash" aria-hidden="true"></i>
      </h3>

      <ul>
        <li
          v-for="r in rooms"
          :key="r.roomId"
          @click="openRoom(r.roomId)"
          :class="{ active: selectedRoom === r.roomId }"
        >
          <strong>{{ r.name || r.roomId }}</strong>
          <div class="preview">{{ r.lastMessage }}</div>
          <small>{{ new Date(r.lastActivity || r.lastUpdated).toLocaleString() }}</small>

          <!-- 🔔 Unread badge -->
          <span v-if="r.hasUnread" class="badge">🔔 New</span>
        </li>
      </ul>
    </aside>

    <section v-if="selectedRoom" class="chat">
      <h3>Room: {{ selectedRoom }}</h3>

      <div ref="chatBox" class="messages">
        <div
          v-for="(msg, i) in messages"
          :key="i"
          :class="['msg', { mine: msg.user === adminName }]"
        >
          <strong>{{ msg.user }}:</strong> {{ msg.message }}
        </div>
        <div v-if="userTyping" class="typing">{{ userTyping }}</div>
      </div>

      <div class="input">
        <input
          v-model="newMessage"
          @keyup.enter="sendMessage"
          placeholder="Type a reply..."
        />
        <button @click="sendMessage">Send</button>
      </div>
    </section>

    <section v-else class="placeholder">
      <h3>Select a room to start chatting</h3>
    </section>
  </div>
</template>

<style scoped>
.admin-chat {
  display: flex;
  gap: 1rem;
  height: 90vh;
}

.rooms {
  width: 30%;
  background: #f3f3f3;
  border-radius: 8px;
  padding: 1rem;
  overflow-y: auto;
}

.rooms ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.rooms li {
  background: #fff;
  padding: 0.5rem;
  margin-bottom: 0.5rem;
  border-radius: 8px;
  cursor: pointer;
  position: relative;
}

.rooms li.active {
  background: #007bff;
  color: white;
}

.rooms .preview {
  color: #666;
  font-size: 14px;
}

.badge {
  background: #ff3b3b;
  color: white;
  padding: 2px 6px;
  border-radius: 6px;
  font-size: 12px;
  margin-left: 8px;
  animation: blink 1.2s infinite;
  position: absolute;
  top: 8px;
  right: 10px;
}

@keyframes blink {
  50% {
    opacity: 0.4;
  }
}

.chat {
  flex: 1;
  background: #f9f9f9;
  border-radius: 8px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
}

.messages {
  flex: 1;
  overflow-y: auto;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: white;
  padding: 0.5rem;
}

.msg {
  margin: 5px 0;
  padding: 8px 12px;
  background: #efefef;
  border-radius: 8px;
  width: fit-content;
  word-break: break-word;
}

.msg.mine {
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

.input {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}

input {
  flex: 1;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 8px;
}

button {
  padding: 8px 12px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 8px;
}

.placeholder {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #777;
}
</style>
