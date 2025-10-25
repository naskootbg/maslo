<script setup>
import { computed } from "vue";

const props = defineProps({
  products: {
    type: Array,
    required: true,
  },
});

const imageBase = "https://maslo1.com/image/"; // adjust if your images are in another folder

// Utility: safely decode HTML in description
function unescapeHtml(html) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html || "";
  return txt.value;
}

const hasProducts = computed(() => props.products && props.products.length > 0);
</script>

<template>
  <div class="products-wrapper" v-if="hasProducts">
    <div class="product-card" v-for="p in products" :key="p.product_id">
      <div class="image-wrap">
        <img
          :src="imageBase + p.image"
          :alt="p.name"
          loading="lazy"
        />
      </div>

      <div class="info">
        <h3 class="title">{{ p.name }}</h3>
        <p class="price">{{ Number(p.price).toFixed(2) }} лв</p>
        <div class="desc" v-html="unescapeHtml(p.description)"></div>
      </div>
    </div>
  </div>

  <p v-else class="no-products">Няма намерени продукти.</p>
</template>

<style scoped>
.products-wrapper {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(2, 1fr); /* default mobile */
  padding: 1rem;
}

@media (min-width: 768px) {
  .products-wrapper {
    grid-template-columns: repeat(5, 1fr); /* desktop */
  }
}

.product-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  display: flex;
  flex-direction: column;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.image-wrap {
  width: 100%;
  aspect-ratio: 1/1;
  background: #fafafa;
  display: flex;
  align-items: center;
  justify-content: center;
  max-height: 150px;
    overflow: visible;

}

.image-wrap img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  transition: transform 0.4s ease; /* smooth zoom transition */
}

@media (hover: hover) and (pointer: fine) {
  .image-wrap img:hover {
    transform: scale(3); /* or 1.15, etc. */
  }
}

.info {
  padding: 0.8rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.title {
  font-size: 0.95rem;
  font-weight: 600;
  line-height: 1.3;
  color: #222;
  margin: 0;
}

.price {
  font-size: 1rem;
  color: #e63946;
  font-weight: 700;
}

.desc {
  font-size: 0.8rem;
  color: #555;
  overflow: hidden;
  max-height: 3.2rem;
  line-height: 1.6;
}

.no-products {
  text-align: center;
  padding: 2rem;
  color: #777;
}
</style>
