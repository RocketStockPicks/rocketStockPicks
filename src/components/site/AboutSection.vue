<template>
  <section id="about">
    <div class="wrap two">
      <div>
        <div class="eyebrow" style="text-align:left">About us</div>
        <h2 class="sec-title" style="text-align:left">Built by traders, <em>taught as a course</em></h2>
        <p class="muted p">We have followed the financial markets and geopolitics for a combined <b>15+ years</b>, using candlestick
          price action and our own Python and Pine Script tools. Our <b>RamBaan Strategy</b>, coded on TradingView, is the
          framework we teach for planning entries, re-entries and exits, and for managing risk.</p>
        <p class="muted p">The {{ tag }} turns that experience into short video lessons, daily screens and practice tools,
          so you can learn to make your own decisions.</p>
        <p class="muted small">RamBaan Strategy copyright application no. {{ copyNo }}</p>
        <div class="byline"><img src="@/assets/rocket-traders.jpg" alt="M/S Rocket Traders" />
          <p class="small">The {{ tag }} is created by <b>M/S Rocket Traders</b>.<br /><span class="muted">Your code to financial markets clarity.</span></p></div>
      </div>
      <div class="card strengths">
        <h3>What we focus on</h3>
        <ul><li v-for="x in focus" :key="x">{{ x }}</li></ul>
      </div>
    </div>
    <div class="wrap"><img class="banner" src="@/assets/banner.jpg" alt="Rising candlestick chart" loading="lazy" /></div>
    <div class="wrap grid g3" style="margin-top:28px">
      <div class="card"><div class="icon">&#9889;</div><h3>Our mission</h3>
        <p>Teach investing and trading as a skill: clear rules, honest risk, and tools that show the data instead of tips.</p></div>
      <div class="card"><div class="icon">&#128065;</div><h3>Our vision</h3>
        <p>A community of disciplined, well-informed traders in India and Australia who understand every position they take.</p></div>
      <div class="card"><div class="icon">&#9878;</div><h3>Our promise</h3>
        <p>Education only. We never handle your account, never promise returns and never sell buy or sell calls.</p></div>
    </div>
  </section>
</template>
<script>
import { COURSE_TAG, COPYRIGHT_APP_NO } from "@/siteConfig";
export default {
  data: () => ({ tag: COURSE_TAG, copyNo: COPYRIGHT_APP_NO,
    focus: ["Price action and candlestick patterns", "Technical indicators for swing trading", "Fundamentals for long-term investing",
      "F&O basics and risk management", "Geopolitics and markets", "Opening and funding broker accounts"] }),
};
</script>
<style scoped>
.two { display: grid; grid-template-columns: 1.2fr 1fr; gap: 40px; align-items: center; }
.p { line-height: 1.7; font-size: 16px; }
.byline { display: flex; align-items: center; gap: 14px; margin-top: 16px; }
.byline img { width: 110px; border-radius: 10px; background: #fff; }
.banner { display: block; width: 100%; max-height: 300px; object-fit: cover; border-radius: 18px; margin-top: 34px; border: 1px solid #1d2747; }
.strengths ul { list-style: none; padding: 0; margin: 10px 0 0; }
.strengths li { padding: 9px 0 9px 30px; position: relative; color: #d6dcef; }
.strengths li::before { content: "\2713"; position: absolute; left: 0; color: var(--yellow); font-weight: 900; }
@media (max-width: 860px) { .two { grid-template-columns: 1fr; } }
</style>
