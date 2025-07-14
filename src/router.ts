import { createRouter, createWebHistory } from "vue-router";

import MainView from "./views/MainView.vue";
import Mcu from "./components/Mcu.vue";
import AboutView from "./views/AboutView.vue";

const routes = [
  { path: "/", component: MainView },
  { path: "/mcu", component: Mcu },
  { path: "/about", component: AboutView },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
