<script setup>
import { ref, onMounted, computed } from "vue";
import { useUserStore } from "@/stores/useUserStore";
import { useRouter } from "vue-router";

const userStore = useUserStore();
const router = useRouter();

const menuOpen = ref(false);
const openCategory = ref(null);
const searchQuery = ref("");

// use store categories directly — always reactive
const categories = computed(() => userStore.categories);

// --- Toggle menu and categories (mobile) ---
function toggleMenu() {
  menuOpen.value = !menuOpen.value;
  openCategory.value = null;
}

function toggleCategory(slug) {
  openCategory.value = openCategory.value === slug ? null : slug;
}

function goTo(path) {
  router.push(path);
  userStore.showSubs = true;
  menuOpen.value = false;
  openCategory.value = null;
}

function logout() {
  userStore.logout();
  router.push("/login");
}

// --- Handle search ---
function performSearch() {
  if (!searchQuery.value.trim()) return;
  router.push(`/search/${encodeURIComponent(searchQuery.value.trim())}`);
  menuOpen.value = false;
}

// --- Load categories once on mount ---

</script>


<template>
  <nav class="navbar">
      <h1 class="site-head"><strong>Моторни масла и филтри. Безплатна доставка при поръчка над 100 лв. <a href="tel:0887429339">0887 429 339</a>  /  <a href="tel:VIBER">VIBER</a></strong></h1>

    <div class="nav-content">
      <!-- Logo -->
      <div class="logo" @click="goTo('/')">
        <img src="/logo.webp" alt="Logo" />
      </div>

      <div class="search-box desktop-only">
        <input
          v-model="searchQuery"
          @keyup.enter="performSearch"
          type="text"
          placeholder="Search products..."
        />
        <button @click="performSearch"><span class="pointer"> <i class="fa fa-search button-search"></i></span></button>
      </div>

      <span class="pointer">  <i class="fa-solid fa-cart-shopping"></i></span>
    <span class="pointer"><i @click="goTo('/profile')" class="fa-solid fa-user"></i></span>
   <span v-if="userStore.isLogged" class="pointer"><i @click="logout" class="fa fa-sign-out" aria-hidden="true"></i></span>

      <!-- Hamburger -->
      <button class="hamburger" @click="toggleMenu">
        <span :class="{ open: menuOpen }"></span>
      </button>

      <!-- Nav Links -->

    </div>
  </nav>
  <nav class="navbar2">
     <div class="nav-content">
    <ul class="nav-links" :class="{ open: menuOpen }">
        <!-- ✅ Mobile Search (on top of menu) -->
        <li class="mobile-search mobile-only">
          <div class="search-box">
            <input
              v-model="searchQuery"
              @keyup.enter="performSearch"
              type="text"
              placeholder="Search products..."
            />
            <button @click="performSearch">🔍</button>
          </div>
        </li>


        <!-- Categories -->
        <li
          class="dropdown"
          v-for="cat in categories"
          :key="cat.slug"
          :class="{ active: openCategory === cat.slug }"
        >
          <div class="dropdown-header" @click="toggleCategory(cat.slug)">
            <span @click="goTo('/' + cat.slug)">{{ cat.name }}</span>
            <span class="toggle-icon">{{ openCategory === cat.slug ? "–" : "+" }}</span>
          </div>

       <ul v-if="cat.subcategories.length > 0" class="submenu" :class="{ open: openCategory === cat.slug }">
  <li
    v-for="sub in cat.subcategories"
    :key="sub.slug"
    class="submenu-item"
    @click="goTo('/' + sub.slug)"
  >
    <img
      v-if="sub.image"
      :src="sub.image.startsWith('http') ? sub.image : 'https://maslo1.com/image/' + sub.image"
      alt=""
      class="subcat-img"

    />
    <span>{{ sub.name }} </span>
  </li>
</ul>

        </li>


      </ul>
</div>
  </nav>
</template>

<style scoped>
  * {

    font-family: 'Roboto:400,300,500,700', sans-serif;
  }
  .site-head a{
     color: #ffcc64;;
   }
.site-head{
  background: linear-gradient(90deg, #1a1a1a, #333);
  font-size: .7rem;
  text-align: center;
  color: white;
  text-transform: uppercase;
}
.pointer{
  cursor: pointer;
  font-size: 1.5rem;
  color: #ffffff;
}
/* Hide or show depending on screen size */
.desktop-only {
  display: flex;
}
.mobile-only {
  display: none;
}

/* Mobile styles */
@media (max-width: 768px) {
  .desktop-only {
    display: none !important;
  }

  .mobile-only {
    display: block !important;
  }

  .mobile-search {
    width: 100%;
    margin-bottom: 10px;
  }

  .mobile-search .search-box {
    width: 100%;
    background: #333;
    padding: 6px 10px;
    border-radius: 25px;
    display: flex;
    align-items: center;
  }

  .mobile-search input {
    flex: 1;
    border: none;
    outline: none;
    background: transparent;
    color: #fff;
    font-size: 0.9rem;
  }

  .mobile-search button {
    background: gold;
    border: none;
    border-radius: 50%;
    width: 28px;
    height: 28px;
    font-size: 0.9rem;
    cursor: pointer;
  }
}

/* --- Base Navbar --- */
.navbar {
  background: linear-gradient(90deg, #1a1a1a, #333);
  color: #fff;
  padding: 0.5rem 1rem;

  z-index: 999;
}
.navbar2 {
  background: linear-gradient(90deg, #1a1a1a, #333);
  color: #fff;
  padding: 0.5rem 1rem;
  position: sticky;
  top: 0;
  z-index: 999;
  display: flex;
  align-items: center;
  justify-content: center; /* centers horizontally */

  margin: auto;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.nav-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1300px;
  margin: auto;
  flex-wrap: wrap;
  gap: 0.5rem;
}

/* --- Logo --- */
.logo {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.logo img {
  width: 200px;
  height: auto;
  border-radius: 50%;
  object-fit: cover;
}

/* --- Search Box --- */
.search-box {
  display: flex;
  align-items: center;
  background: #222;
  border-radius: 25px;
  padding: 4px 10px;
  flex: 1;
  max-width: 400px;
  min-width: 50px;
}

.search-box input {
  background: #ffcc64;
  border: none;
  color: #fff;
  outline: none;
  flex: 1;
  padding: 6px 10px;
}

.search-box button {
  background:  transparent;
  border: none;
  border-radius: 50%;
  width: 28px;
  height: 28px;
  cursor: pointer;
  font-size: 0.9rem;
}

/* --- Links --- */
.nav-links {
  display: flex;
  align-items: center;
  gap: .9rem;
  list-style: none;
  transition: all 0.3s ease;


}

.nav-links a {
  color:  #ffcc64;
  text-decoration: none;
  font-weight: 500;
  transition: 0.3s;
  cursor: pointer;
}

.nav-links a:hover {
  color: #fffa66;
}

/* --- Dropdown --- */
.dropdown {
  position: relative;
  text-transform: uppercase;
  font-size: 1vw;
}

.dropdown-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  color: #ffcc64;
}

.toggle-icon {
  font-size: 1rem;
  user-select: none;
  padding: 0 4px;
}

.submenu {
  position: absolute;
  top: 100%; /* eliminate small gap */
  left: 0;
  background: #eeeeee;
  color: black;
  display: none;
  flex-direction: column;
  border-radius: 6px;
  min-width: 180px;
  padding: 0.5rem;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  transition: opacity 0.2s ease;
  opacity: 0;
  visibility: hidden;
  z-index: 9999;

}
.dropdown:hover .submenu,
.dropdown .submenu:hover {
  display: flex;
  opacity: 1;
  visibility: visible;
}
.submenu li {
  margin: 0.4rem 0;
  cursor: pointer;
    font-size: .9vw;
}

.submenu li:hover {
  color: #ffd966;
  background: black;
}
/* Desktop hover dropdown */
@media (min-width: 769px) {
  .dropdown:hover .submenu {
    display: flex;
  }
  .toggle-icon {
    display: none;
  }
}

/* --- Admin Button --- */
.admin-btn {
  background: gold;
  color: #222 !important;
  padding: 4px 10px;
  border-radius: 5px;
  font-weight: 600;
}

/* --- Hamburger --- */
.hamburger {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
}

.hamburger span,
.hamburger span::before,
.hamburger span::after {
  display: block;
  width: 24px;
  height: 2px;
  background: #fff;
  position: relative;
  transition: 0.3s;
}

.hamburger span::before,
.hamburger span::after {
  content: "";
  position: absolute;
  left: 0;
}

.hamburger span::before {
  top: -6px;
}

.hamburger span::after {
  top: 6px;
}

.hamburger span.open {
  background: transparent;
}

.hamburger span.open::before {
  transform: rotate(45deg);
  top: 0;
}

.hamburger span.open::after {
  transform: rotate(-45deg);
  top: 0;
}

/* --- Mobile --- */
@media (max-width: 768px) {
  .hamburger {
    display: block;
  }

  .nav-links {
    position: absolute;
    top: 70px;
    right: 0;
    background: #222;
    flex-direction: column;
    width: 90%;
    padding: 1rem;
    opacity: 0;
    pointer-events: none;
    border-left: 1px solid #333;
    transition: opacity 0.3s ease;
  }

  .nav-links.open {
    opacity: 1;
    pointer-events: auto;

  }

  .dropdown .submenu {
    position: static;
    display: none;
    background:#eeeeee;
    border-radius: 5px;
    padding-left: 1rem;
    margin-top: 0.3rem;

  }

  .dropdown.active .submenu {
    display: flex;
  }

  .search-box {
    order: 3;
    width: 100%;
  }
}

/* --- Enhanced Submenu Layout with Images --- */
.submenu {
  flex-wrap: wrap; /* allow 2 items per row on desktop */
  min-width: 500px;
}

.submenu-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 50%;              /* ✅ two per row on desktop */
  box-sizing: border-box;
  padding: 4px 8px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.submenu-item:hover {
  color: #ffd966;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 4px;
}

.subcat-img {
  width: 30px;
  height: 30px;
  object-fit: contain;
  border-radius: 4px;
  background: #111;
  border: 1px solid #333;
}

/* On mobile: revert to single column */
@media (max-width: 768px) {
  .submenu-item {
    width: 100%;
  }
  .dropdown{
    font-size: 3vw;
  }
  .submenu li {
  margin: 0.4rem 4rem;
  cursor: pointer;
    font-size: 2.95vw;
}
.dropdown-header{
  margin-left: 6rem;
}
}
@media (min-width: 769px) {
  .dropdown:hover .submenu {
    display: flex;
    flex-wrap: wrap;
    flex-direction: row !important; /* 👈 this fixes the 1-column issue */
    width: 360px; /* optional, makes it wide enough for 2 columns */
  }
}
</style>
