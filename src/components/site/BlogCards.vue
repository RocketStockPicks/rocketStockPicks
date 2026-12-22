<template>
  <div class="grid bc">
    <router-link v-for="p in posts" :key="p.slug" :to="'/blog/' + p.slug" class="card post">
      <img v-if="p.cover" :src="p.cover" alt="" loading="lazy" />
      <div class="meta small muted">{{ nice(p.date) }} · {{ p.minutes }} min read</div>
      <h3>{{ p.title }}</h3>
      <p class="muted">{{ p.summary }}</p>
      <div><span v-for="t in p.tags" :key="t" class="pill">{{ t }}</span></div>
    </router-link>
  </div>
</template>
<script>
import { niceDate } from "@/blog";
export default { props: { posts: { type: Array, required: true } }, methods: { nice: niceDate } };
</script>
<style scoped>
.bc { grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 22px; }
.post { text-decoration: none; color: inherit; display: block; transition: transform .15s, border-color .15s; }
.post:hover { transform: translateY(-3px); border-color: var(--yellow); }
.post img { width: 100%; height: 170px; object-fit: cover; border-radius: 10px; margin-bottom: 12px; }
.post h3 { margin: 6px 0 8px; line-height: 1.35; }
.post .pill { margin: 8px 6px 0 0; }
</style>
