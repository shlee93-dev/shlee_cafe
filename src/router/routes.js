// import store from "../store";

export default [
  {
    path: "/",
    name: "home",
    component: () => import("./views/Home.vue"),
  },
  {
    path: "/about",
    name: "About",
    component: () => import("./views/About.vue"),
  },
  {
    path: "/shop",
    name: "Shop",
    component: () => import("./views/Shop.vue"),
  },
  {
    path: "/product",
    name: "Product",
    component: () => import("./views/Product.vue"),
  },
  {
    path: "/quest",
    name: "Qmenu",
    component: () => import("./views/Qmenu.vue"),
  },
  {
    path: "/whiskyTest",
    name: "Whisky",
    component: () => import("./views/Whisky.vue"),
  },
  {
    path: "/menu",
    name: "Menu",
    component: () => import("./views/Menu.vue"),
  }
//   {
//     path: "/404",
//     name: "404",
//     component: () => import("./views/_404.vue"),
//     props: true,
//   },
//   // Redirect any unmatched routes to 404 page.
//   {
//     path: "/:pathMatch(.*)*",
//     redirect: "404",
//   },
];