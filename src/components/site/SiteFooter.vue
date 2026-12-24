<template>
  <footer class="ftr">
    <div class="wrap cols">
      <div><div class="brand"><img src="@/assets/brand-logo.jpeg" alt="" /> Rocket Stock Picks</div>
        <p class="muted small">{{ tag }}: education in investing and trading for India and the US.</p></div>
      <div><b>Platform</b><a :href="app + '/courses'">Lessons</a><a :href="app + '/pricing'">Plans</a><a :href="app + '/login'">Log in</a><a :href="app + '/install'">Install the app</a></div>
      <div><b>Legal</b><a :href="app + '/legal/terms'">Terms</a><a :href="app + '/legal/privacy'">Privacy</a><a :href="app + '/legal/refunds'">Refunds</a><a href="#compliance">Escalation matrix</a></div>
      <div><b>Follow</b><router-link to="/blog">Blog</router-link><a :href="l.telegram" target="_blank" rel="noopener">Telegram</a><a :href="l.x" target="_blank" rel="noopener">X (Twitter)</a><a :href="l.instagram" target="_blank" rel="noopener">Instagram</a></div>
    </div>
    <div class="wrap disc small muted">
      Education only. {{ registered ? "" : "Not registered with SEBI as a Research Analyst or Investment Adviser. " }}No buy or sell
      recommendations, tips or portfolio management. Stocks shown for study are not recommendations and we may hold positions in them.
      We do not trade on your behalf or manage your money, and we do not claim our information is 100% accurate: please check with
      your own trusted sources. Trading and investing are risky; all the money in your demat account can go down to zero.
      Investments in the securities market are subject to market risks. {{ hours }}
      © {{ year }} {{ legal }}. Rocket Stock Picks is a brand of {{ legal }}.
    </div>
    <div v-if="counter" class="wrap counter"><span class="muted small">Page views</span>
      <img :src="counter" alt="Page views counter" referrerpolicy="no-referrer-when-downgrade" /></div>
  </footer>
</template>
<script>
import { APP_URL, COURSE_TAG, SEBI, LINKS, VIEW_COUNTER, LEGAL_NAME, SERVICE_HOURS } from "@/siteConfig";
export default { data: () => ({ legal: LEGAL_NAME, counter: VIEW_COUNTER, l: LINKS, app: APP_URL, tag: COURSE_TAG, registered: !!SEBI.regNo, hours: SERVICE_HOURS, year: new Date().getFullYear() }) };
</script>
<style scoped>
.ftr { background: #040714; padding: 46px 0 24px; }
.cols { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 30px; }
.cols b { display: block; margin-bottom: 10px; }
.cols a { display: block; color: var(--mute); text-decoration: none; line-height: 2; }
.cols a:hover { color: var(--yellow); }
.brand { display: flex; align-items: center; gap: 10px; font-weight: 900; margin-bottom: 10px; }
.brand img { width: 34px; height: 34px; border-radius: 9px; }
.counter { display: flex; align-items: center; justify-content: center; gap: 10px; margin-top: 14px; }
.counter img { height: 22px; border-radius: 4px; }
.disc { border-top: 1px solid #141d3a; margin-top: 30px; padding-top: 18px; line-height: 1.7; }
@media (max-width: 760px) { .cols { grid-template-columns: 1fr 1fr; } .cols > div:first-child { grid-column: 1 / -1; } }
</style>
