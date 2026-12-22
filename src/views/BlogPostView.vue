<template>
  <div class="rsp">
    <SiteHeader />
    <section class="post-wrap">
      <div class="wrap narrow">
        <router-link to="/blog" class="back small">&larr; All posts</router-link>
        <template v-if="post">
          <h1 class="ptitle">{{ post.title }}</h1>
          <div class="muted small">{{ nice(post.date) }} · {{ post.author }} · {{ post.minutes }} min read</div>
          <img v-if="post.cover" :src="post.cover" alt="" class="cover" />
          <article class="post-body" v-html="post.html"></article>
          <div class="share small">Share:
            <a :href="'https://x.com/intent/post?url=' + url + '&text=' + text" target="_blank" rel="noopener">X</a>
            <a :href="'https://t.me/share/url?url=' + url + '&text=' + text" target="_blank" rel="noopener">Telegram</a>
            <a :href="'https://wa.me/?text=' + text + '%20' + url" target="_blank" rel="noopener">WhatsApp</a>
            <a :href="'https://www.linkedin.com/sharing/share-offsite/?url=' + url" target="_blank" rel="noopener">LinkedIn</a>
          </div>
          <p class="disc small muted">Education only. Rocket Stock Picks is not registered with SEBI as a Research Analyst or
            Investment Adviser and does not give buy or sell recommendations. Examples are from the past and do not
            predict future results. Trading carries a high risk of loss.</p>
          <div class="card cta">
            <h3>Learn the full method</h3>
            <p class="muted">The #RocketTradersCourse: 16 video lessons, daily screens and the Ask assistant.</p>
            <a class="btn btn-main" :href="app + '/signup'">Join free</a> <a class="btn ghost" href="/#plans">See plans</a>
          </div>
        </template>
        <p v-else class="lead" style="margin-top:30px">That post was not found. <router-link to="/blog">See all posts</router-link>.</p>
      </div>
    </section>
    <SiteFooter />
  </div>
</template>
<script>
import "@/styles/site.css";
import { APP_URL } from "@/siteConfig";
import { findPost, niceDate } from "@/blog";
import SiteHeader from "@/components/site/SiteHeader.vue";
import SiteFooter from "@/components/site/SiteFooter.vue";
export default {
  components: { SiteHeader, SiteFooter },
  data: () => ({ app: APP_URL }),
  computed: {
    post() { return findPost(this.$route.params.slug); },
    url() { return encodeURIComponent("https://rocketstockpicks.co.in/blog/" + this.$route.params.slug); },
    text() { return encodeURIComponent(this.post ? this.post.title : ""); },
  },
  watch: { post: { immediate: true, handler(p) { document.title = (p ? p.title + " · " : "") + "Rocket Stock Picks"; } } },
  methods: { nice: niceDate },
};
</script>
<style scoped>
.post-wrap { padding-top: 46px; }
.narrow { max-width: 780px; }
.back { color: var(--yellow); text-decoration: none; }
.ptitle { font-size: clamp(30px, 4.5vw, 44px); line-height: 1.15; margin: 18px 0 10px; font-weight: 900; }
.cover { width: 100%; border-radius: 14px; margin: 22px 0 6px; }
.post-body { font-size: 17.5px; line-height: 1.8; color: #dbe2f3; margin-top: 26px; }
.post-body >>> h2 { font-size: 26px; margin: 34px 0 10px; color: #fff; }
.post-body >>> h3 { font-size: 21px; margin: 26px 0 8px; color: #fff; }
.post-body >>> a { color: var(--yellow); }
.post-body >>> img { max-width: 100%; border-radius: 10px; margin: 12px 0; }
.post-body >>> blockquote { border-left: 4px solid var(--yellow); margin: 18px 0; padding: 4px 18px; color: #c9d2ea; background: #0d1530; border-radius: 0 10px 10px 0; }
.post-body >>> code { background: #0d1530; padding: 2px 6px; border-radius: 5px; font-size: 15px; }
.post-body >>> pre { background: #0d1530; padding: 14px; border-radius: 10px; overflow-x: auto; }
.post-body >>> table { border-collapse: collapse; width: 100%; margin: 14px 0; font-size: 15px; }
.post-body >>> th, .post-body >>> td { border: 1px solid #1d2747; padding: 8px 10px; text-align: left; }
.post-body >>> ul, .post-body >>> ol { padding-left: 24px; }
.share { margin: 30px 0 8px; display: flex; gap: 14px; flex-wrap: wrap; align-items: center; }
.share a { color: var(--yellow); }
.disc { border-top: 1px solid #141d3a; padding-top: 14px; margin-top: 18px; line-height: 1.7; }
.cta { margin: 26px 0 10px; text-align: center; }
.cta .btn { margin: 6px 4px 0; }
</style>
