import { defineStore } from 'pinia';

export const useOrderStore = defineStore('useOrderStore', {
  state: () => ({
    products: [],

  }),

  getters: {

  },

  actions: {
  productsPerCategory(id) {
    console.log(id);
  if (!this.products?.length) return [];

  // Convert to string once (categories are strings)
  const catId = String(id).trim();

  return this.products.filter(p => {
    if (!p.categories) return false;

    // Split "69,125,127" → ["69", "125", "127"]
    const catArray = p.categories
      .split(",")
      .map(c => c.trim())
      .filter(Boolean); // remove empty entries

    // Return only if exact match
    return catArray.includes(catId);
  });
}
,
  async fetchProducts() {
      try {
        const response = await fetch(`masla.json`);
        if (!response.ok) {
          throw new Error(`Failed to fetch: ${response.status}`);
        }
        const data = await response.json();
        this.products = data;
      } catch (err) {
        console.error("Error fetching oil:", err);
        this.products = null; // reset if failed
      }
    },

    dosomething() { },
  },
});
