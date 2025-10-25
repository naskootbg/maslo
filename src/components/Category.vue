<script setup>
import { computed,ref } from "vue";
import { useUserStore } from "@/stores/useUserStore";
import { useOrderStore } from "@/stores/useOrderStore";
import { useRouter, useRoute } from "vue-router";
import ProductsGrid from "@/components/Product.vue";


const router = useRouter();
const userStore = useUserStore();
const orderStore = useOrderStore();

const props = defineProps({
  category: { type: Object, required: true },
});

const subCats = computed(() => userStore.currentSub);
 const route = useRoute();
const categoryId = computed(() => {
  return userStore.bySlug(route.params.slug).category_id || props.category.id;
});
const result = userStore.isThatSub(categoryId.value);

const products = computed(() => orderStore.productsPerCategory(categoryId.value));
const unescapedDescription = computed(() => {
  const desc = props.category?.description || "";
  const txt = document.createElement("textarea");
  txt.innerHTML = desc;
  return txt.value;
});

function goTo(path) {
  userStore.showSubs = true;
  router.push(path);
}
function goToSub(path) {
  userStore.showSubs = false;
  router.push(path);
}
</script>

<template>
  <div v-if="props.category" class="category-layout">


    <!-- Sticky sidebar -->
    <aside class="sidebar">
      <h3>Филтри</h3>
      <p class="placeholder">Филтрите ще бъдат тук...</p>
    </aside>

    <!-- Content area -->
    <section v-if="props.category" class="content">

      <h1>{{ props.category.name }}</h1>
       <div class="breadcrumb">
      <i class="fa fa-home" @click="goTo('/')"></i>
      <span v-if="props.category.parent_id" @click="goTo('/' + userStore.slugById(props.category.parent_id))">
        / {{ userStore.bySlug(userStore.slugById(props.category.parent_id)).name }}
      </span>
      <span> / {{props.category.name}}</span>
    </div>
      <div v-if="!userStore.isThatSub(categoryId)" class="sub-display">
        <div v-for="cat in subCats" :key="cat.id" class="subcategory">
          <div @click="goToSub(cat.slug)" class="subcat-inner">
            <img v-if="cat.image" :src="`https://maslo1.com/image/${cat.image}`" :alt="cat.name" />
            <span>{{ cat.name }}</span>
          </div>
        </div>
      </div>
             <!-- PTODUCTS -->







<ProductsGrid :products="products"/>
<!-- <pre>{{ products }}</pre> -->
      <div v-html="unescapedDescription"></div>
    </section>
  </div>

</template>

<style scoped>
/* --- Layout --- */
.category-layout {
  display: flex;
  flex-direction: row;
  gap: 1.5rem;
  width: 100%;
  margin: 0 auto;
  padding: 1rem 2vw;
}

.breadcrumb {
  background: #fff;
  cursor: pointer;
}

/* Sticky sidebar */
.sidebar {
  flex: 0 0 220px;
  background: #fff;
  border-radius: 12px;
  padding: 1rem;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  height: fit-content;
  position: sticky;
  top: 4rem;
  /* sticks nicely below header */
  align-self: flex-start;
}

.sidebar h3 {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.placeholder {
  font-size: 0.9rem;
  color: #666;
}

/* --- Content --- */
.content {
  flex: 1;
}

/* Subcategories grid */
.sub-display {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 1rem;
  margin-bottom: 1rem;
}

/* 6 per row on desktop */
@media (min-width: 1024px) {
  .sub-display {
    grid-template-columns: repeat(6, 1fr);
  }
}

/* 2 per row on mobile */
@media (max-width: 640px) {
  .sub-display {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Subcategory cards */
.subcategory {
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
  text-align: left;
  min-height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-transform: uppercase;
}

.subcategory:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
  background: #ffd966;


}

.subcat-inner {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
}

.subcat-inner img {
  height: 35px;
  width: auto;
  object-fit: contain;
}

.subcat-inner span {
  font-size: 0.95rem;
  font-weight: 500;
  color: #333;
}

/* Mobile: sidebar moves above content */
@media (max-width: 768px) {
  .category-layout {
    flex-direction: column;
  }

  .sidebar {
    width: 100%;
    order: -1;
    position: relative;
    top: 0;
  }
}
</style>
