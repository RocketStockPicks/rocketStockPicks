import Vue from "vue";
import VueRouter from "vue-router";
import HomeView from "../views/HomeView.vue";

Vue.use(VueRouter);

const routes = [
  { path: "/", name: "home", component: HomeView },
  { path: "/blog", name: "blog", component: () => import(/* webpackChunkName: "blog" */ "../views/BlogListView.vue") },
  { path: "/blog/:slug", name: "post", component: () => import(/* webpackChunkName: "blog" */ "../views/BlogPostView.vue") },
  { path: "*", redirect: "/" },
];

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved;
    if (to.hash) return { selector: to.hash, offset: { x: 0, y: 70 } };
    return { x: 0, y: 0 };
  },
});

export default router;
