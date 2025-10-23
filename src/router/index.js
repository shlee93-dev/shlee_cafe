import { createRouter, createWebHistory } from "vue-router";

import routes from "./routes";
import store from "../store";

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

router.beforeEach((to, from) => {
  store.commit('progressStateChange', true)
  
});

router.afterEach((to, from) => {
  setTimeout(() => {
    store.commit('progressStateChange', false)
  }, 100);
});


export default router;