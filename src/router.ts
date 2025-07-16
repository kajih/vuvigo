import { createRouter, createWebHistory } from "vue-router";

import MainView from "./views/MainView.vue";
import AboutView from "./views/AboutView.vue";
import McuView from "./views/McuView.vue";

const routes = [
  { path: "/", component: MainView },
  { path: "/mcu", component: McuView },
  { path: "/about", component: AboutView },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
