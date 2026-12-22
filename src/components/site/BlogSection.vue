<template>
  <section v-if="posts.length" id="blog">
    <div class="wrap">
      <div class="eyebrow">Blog</div>
      <h2 class="sec-title">Latest from the <em>blog</em></h2>
      <BlogCards :posts="posts" />
      <p style="text-align:center;margin-top:28px"><router-link class="btn ghost" to="/blog">All posts</router-link></p>
    </div>
  </section>
</template>
<script>
import { POSTS } from "@/blog";
import BlogCards from "@/components/site/BlogCards.vue";
export default { components: { BlogCards }, data: () => ({ posts: POSTS.slice(0, 3) }) };
</script>
