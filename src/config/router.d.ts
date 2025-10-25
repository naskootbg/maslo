import type { Router } from "vue-router";

// Tell TypeScript that router.js exports a Router instance
declare module "./router" {
  const router: Router;
  export default router;
}
