<template>
  <section id="top" class="hero">
    <div class="wrap inner">
      <div class="text">
        <span class="pill">{{ tag }}</span>
        <h1>Learn to invest and trade<br /><em>with a plan, not tips.</em></h1>
        <p class="sub">Video lessons from first principles to index options, daily screens for India, the US and Australia,
          20 chart patterns to study, and an Ask assistant that answers in plain words from our own data.</p>
        <div class="btns">
          <a class="btn btn-main" :href="app + '/signup'">Join free with your mobile number</a>
          <a class="btn ghost" href="#plans">See plans</a>
        </div>
        <p class="muted small">Education only: no buy or sell calls, no tips, no account handling.</p>
      </div>
      <img class="logo" src="@/assets/brand-logo.jpeg" alt="Rocket Stock Picks" />
    </div>
    <div class="wrap stats">
      <div v-for="s in stats" :key="s.l"><b>{{ s.n }}</b><span>{{ s.l }}</span></div>
    </div>
  </section>
</template>
<script>
import { APP_URL, COURSE_TAG } from "@/siteConfig";
export default {
  data: () => ({
    app: APP_URL, tag: COURSE_TAG,
    stats: [{ n: "16", l: "video lessons" }, { n: "3", l: "markets: India, US, Australia" }, { n: "20", l: "chart patterns" }, { n: "24x7", l: "web app on any phone" }],
  }),
};
</script>
<style scoped>
.hero { background: radial-gradient(900px 400px at 75% 20%, #1b2a66 0%, transparent 60%), var(--bg); padding-top: 70px; }
.inner { display: grid; grid-template-columns: 1.3fr 1fr; gap: 40px; align-items: center; }
h1 { font-size: clamp(34px, 5.2vw, 60px); line-height: 1.08; font-weight: 900; margin: 16px 0; }
h1 em { font-style: normal; color: var(--yellow); }
.sub { color: var(--mute); font-size: 18px; line-height: 1.6; max-width: 620px; }
.btns { display: flex; gap: 12px; flex-wrap: wrap; margin: 26px 0 12px; }
.logo { width: 100%; max-width: 420px; justify-self: center; border-radius: 32px; box-shadow: 0 30px 80px rgba(111, 139, 255, .25); }
.stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-top: 56px; }
.stats div { background: var(--card); border: 1px solid var(--line); border-radius: 16px; padding: 18px; }
.stats b { display: block; font-size: 30px; color: var(--yellow); }
.stats span { color: var(--mute); font-size: 14px; }
@media (max-width: 860px) { .inner { grid-template-columns: 1fr; } .logo { max-width: 260px; order: -1; } .stats { grid-template-columns: repeat(2, 1fr); } }
</style>
