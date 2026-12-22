<template>
  <header class="hdr">
    <div class="wrap row">
      <a :href="home + '#top'" class="brand"><img src="@/assets/brand-logo.jpeg" alt="" /><span>Rocket Stock Picks</span></a>
      <nav :class="{ open }">
        <a v-for="l in links" :key="l.id" :href="home + '#' + l.id" @click="open = false">{{ l.label }}</a>
        <router-link to="/blog" @click.native="open = false">Blog</router-link>
        <a class="only-mobile" :href="app + '/login'">Log in</a>
      </nav>
      <div class="cta">
        <a class="btn ghost small hide-m" :href="app + '/login'">Log in</a>
        <a class="btn btn-main small" :href="app + '/signup'">Join free</a>
        <button class="burger" aria-label="Menu" @click="open = !open">&#9776;</button>
      </div>
    </div>
  </header>
</template>
<script>
import { APP_URL } from "@/siteConfig";
export default {
  data: () => ({
    app: APP_URL, open: false,
    links: [{ id: "top", label: "Home" }, { id: "about", label: "About" }, { id: "course", label: "Course" },
      { id: "services", label: "Services" }, { id: "plans", label: "Plans" }, { id: "compliance", label: "Compliance" },
      { id: "faq", label: "FAQ" }, { id: "contact", label: "Contact" }],
  }),
  computed: { home() { return this.$route && this.$route.path === "/" ? "" : "/"; } },
};
</script>
<style scoped>
.hdr { position: sticky; top: 0; z-index: 50; background: rgba(6, 10, 23, 0.92); backdrop-filter: blur(8px); border-bottom: 1px solid #141d3a; }
.row { display: flex; align-items: center; gap: 18px; height: 64px; }
.brand { display: flex; align-items: center; gap: 10px; text-decoration: none; font-weight: 900; letter-spacing: .3px; }
.brand img { width: 38px; height: 38px; border-radius: 10px; object-fit: cover; }
nav { display: flex; gap: 22px; margin: 0 auto; }
nav a { text-decoration: none; color: #c9d2ea; font-size: 14px; }
nav a:hover { color: var(--yellow); }
.cta { display: flex; gap: 10px; align-items: center; }
.burger { display: none; background: none; border: 0; color: var(--ink); font-size: 24px; cursor: pointer; }
.only-mobile { display: none; }
@media (max-width: 980px) {
  nav { display: none; position: absolute; top: 64px; left: 0; right: 0; flex-direction: column; gap: 0; background: #081027; border-bottom: 1px solid #1d2747; }
  nav.open { display: flex; }
  nav a { padding: 14px 20px; border-top: 1px solid #141d3a; }
  .only-mobile { display: block; }
  .burger { display: block; }
  .hide-m { display: none; }
  .brand span { font-size: 15px; }
}
</style>
