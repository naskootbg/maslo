import { defineStore } from "pinia";

// Helper to decode JWT safely
function parseJwt(token) {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
}

export const useUserStore = defineStore("userStore", {
  state: () => ({
    isLogged: false,
    username: null,
    role: null,
    topCategories: [],
    subCategories: [],
    slugs: [],
    categories: [],
    currentSub: null,
    showSubs: true,
  }),

  getters: {
    isAdmin: (s) => s.role === "Admin",
      isThatSub: (state) => {
      return (id) => {
        const idStr = String(id);
        const exists = state.categories.some(c => String(c.id) === idStr);
        return !exists;
      };
    },
  },

  actions: {
    clearCurSubs(){
this.currentSub = null;
    },
    slugById(id){
const current = this.slugs.find(p => p.query.replace("category_id=","") == id);
 if (!current) {
    this.currentSub = null;
    return null;
  }

return current.keyword;
    },
bySlug(slug) {
  const current = this.slugs.find(p => p.keyword === slug);
  if (!current) {
    this.currentSub = null;
    return null;
  }

  // only handle categories
  if (current.query && current.query.includes("category")) {
    const id = current.query.replace("category_id=", "");

    // first, try to find in main categories
    let category = this.categories.find(c => c.id == id);
    if (category) {
      this.currentSub = category.subcategories || null;

      return category;
    }

    // if not found, try subcategories
    category = this.subCategories.find(c => c.category_id == id);

    this.currentSub = null; // subcategories usually don’t have nested ones
    return category || null;
  }

  // if query doesn’t contain 'category'
  this.currentSub = null;
  return null;
},
    // Called manually after login or automatically on app mount
    initialize() {
      const token = localStorage.getItem("token");
      if (!token) {
        this.isLogged = false;
        this.username = null;
        this.role = null;
        return;
      }

      const decoded = parseJwt(token);
      if (decoded && decoded.exp * 1000 > Date.now()) {
        this.isLogged = true;
        this.username = decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"] || decoded.name || null;
        this.role = decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] || decoded.role || null;
      } else {
        // Expired token
        localStorage.removeItem("token");
        this.isLogged = false;
        this.username = null;
        this.role = null;
      }
    },

    login(token) {
      localStorage.setItem("token", token);
      this.initialize(); // decode right away
    },

    logout() {
      localStorage.removeItem("token");
      this.isLogged = false;
      this.username = null;
      this.role = null;
    },
      async fetchCategories() {
      try {
        const [topRes, subRes, urlsRes] = await Promise.all([
          fetch('top-category.json'),
          fetch('sub-category.json'),
          fetch('url.json'),
        ])

        if (!topRes.ok || !subRes.ok) {
          throw new Error('Failed to load one or both category files')
        }

        const [topData, subData, urlData] = await Promise.all([
          topRes.json(),
          subRes.json(),
          urlsRes.json(),
        ])

        this.topCategories = topData;
        this.subCategories = subData;
        this.slugs = urlData;

        this.buildCategories();
      } catch (err) {
        console.error('Error loading categories:', err)
      }
    },
 buildCategories() {
  const getSlug = (categoryId) => {
    const found = this.slugs.find(s => s.query === `category_id=${categoryId}`);
    return found ? found.keyword : "";
  };

  const merged = this.topCategories.map(top => {
    // get subcategories for this parent
    const subs = this.subCategories.filter(
      sub => sub.parent_id === top.category_id
    );

    // ✅ remove duplicates by name
    const uniqueSubs = [];
    const seenNames = new Set();

    for (const sub of subs) {
      const cleanName = sub.name.trim().toLowerCase();
      if (!seenNames.has(cleanName)) {
        seenNames.add(cleanName);
        uniqueSubs.push({
          id: sub.category_id,
          name: sub.name,
          slug: getSlug(sub.category_id),
          image: sub.image || "",
        });
      }
    }

    return {
      id: top.category_id,
      name: top.name,
      description: top.description,
      slug: getSlug(top.category_id),
      subcategories: uniqueSubs,
    };
  });

  this.categories = merged;
},


  },
});
