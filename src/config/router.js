import { createRouter, createWebHashHistory, createWebHistory  } from "vue-router";
import HomePage from "@/view/Home.vue"; // adjust the path if needed
import Login from "@/view/Login.vue";
import Register from "@/view/Register.vue";
import ProfileEdit from "@/view/ProfileEdit.vue";
import AdminPage from "@/view/AdminPage.vue";

const routes = [
  {
    path: "/:slug",
    name: "home",
    component: HomePage,
  },
   { path: "/login", component: Login },
  { path: "/register", component: Register },
  { path: "/profile", component: ProfileEdit },
  { path: "/admin", component: AdminPage },
//     { path: '/track/:id', name: 'Track', component: Track },
//  { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
