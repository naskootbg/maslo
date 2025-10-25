<script setup>
  import { ref, onMounted } from 'vue';
  import Chat from '@/components/admin/Chat.vue';

  // import { useAdminStore } from '@/stores/useAdminStore';

  // const adminStore = useAdminStore();

  const activeView = ref('dashboard');
  // onMounted(async () => {
  //   adminStore.onEnter();
  // });
</script>

<template>
  <div class="admin-layout">
    <!-- Sidebar -->
    <aside class="sidebar">
      <ul>
        <li @click="activeView = 'dashboard'">Табло</li>
        <li @click="activeView = 'category'">Категории</li>
        <li @click="activeView = 'products'">Продукти</li>
        <li @click="activeView = 'orders'">Поръчки</li>
        <li @click="activeView = 'settings'">Настройки</li>
        <li @click="activeView = 'prices'">Цени</li>
      </ul>
    </aside>

    <!-- Main content -->
    <main class="main-content">
      <div v-if="activeView === 'dashboard'">
       <Chat />
      </div>
      <div v-else-if="activeView === 'products'">
        PRODUCTS HERE

      </div>
      <div v-else-if="activeView === 'orders'">
        ORDERS HERE
      </div>
      <div v-else-if="activeView === 'settings'">
        <h1>Settings</h1>
        <p>Update your settings here.</p>
      </div>
      <div v-else-if="activeView === 'category'">
        CATEGORIES HERE
      </div>
      <div v-else-if="activeView === 'prices'">
       PROCES HERE
      </div>
    </main>
  </div>
</template>


<style scoped>
  .admin-layout {
    display: flex;
    height: 100vh;
    font-family: sans-serif;
  }

  /* Sidebar styles */
  .sidebar {
    width: 9rem;
    background-color: #2c3e50;
    color: white;
    padding: 1rem;
    box-sizing: border-box;
  }

    .sidebar ul {
      list-style: none;
      padding: 0;
      color: white;
    }

    .sidebar li {
      margin-bottom: 1rem;
      cursor: pointer;
      padding: 0.5rem;
      border-radius: 5px;
    }

      .sidebar li:hover {
        background-color: #34495e;
      }

  /* Content styles */
  .main-content {
    flex: 1;
    padding: 2rem;
    background: #f8f8f8;
    overflow-y: auto;
  }
</style>
