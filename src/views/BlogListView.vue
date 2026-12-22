<template>
  <div class="rsp">
    <SiteHeader />
    <section class="blog-top">
      <div class="wrap">
        <div class="eyebrow">Blog</div>
        <h1 class="sec-title">Notes on investing and <em>trading</em></h1>
        <p class="lead">Methods explained with past examples. Education only: no buy or sell calls.</p>
        <div v-if="tags.length" class="tags">
          <button :class="{ on: !tag }" @click="tag = ''">All</button>
          <button v-for="t in tags" :key="t" :class="{ on: tag === t }" @click="tag = t">{{ t }}</button>
        </div>
        <BlogCards v-if="shown.length" :posts="shown" />
        <p v-else class="muted">No posts yet.</p>
      </div>
    </section>
    <SiteFooter />
  </div>
</template>
<script>
import "@/styles/site.css";
import { POSTS } from "@/blog";
import SiteHeader from "@/components/site/SiteHeader.vue";
import SiteFooter from "@/components/site/SiteFooter.vue";
import BlogCards from "@/components/site/BlogCards.vue";
export default {
  components: { SiteHeader, SiteFooter, BlogCards },
  data: () => ({ tag: "" }),
  computed: {
    tags() { return [...new Set(POSTS.flatMap((p) => p.tags))].sort(); },
    shown() { return this.tag ? POSTS.filter((p) => p.tags.includes(this.tag)) : POSTS; },
  },
  mounted() { document.title = "Blog · Rocket Stock Picks"; },
};
</script>
<style scoped>
.blog-top { padding-top: 60px; }
.tags { display: flex; flex-wrap: wrap; gap: 8px; margin: 10px 0 26px; }
.tags button { background: #0f1733; color: #c9d2ea; border: 1px solid #1d2747; border-radius: 999px; padding: 7px 14px; cursor: pointer; }
.tags button.on { background: var(--yellow); color: #111; border-color: var(--yellow); }
</style>
