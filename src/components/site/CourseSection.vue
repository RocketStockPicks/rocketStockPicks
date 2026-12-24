<template>
  <section id="course">
    <div class="wrap">
      <div class="eyebrow">{{ tag }}</div>
      <h2 class="sec-title">The <em>course</em></h2>
      <p class="lead">13 lessons in four modules, step-by-step broker guides, and two new courses in English, Hindi (हिंदी)
        and Hinglish, with subtitles in all three: positional trading and investing for US and Indian stocks, and trading psychology
        with the main indicators, using real past prices. The first lesson is free.</p>
      <div class="card free">
        <div class="ftxt"><span class="pill">Free lesson</span><h3>Introduction to investing</h3>
          <p class="muted">Watch the first lesson of the course now, no account needed. About 6 minutes.</p>
          <a class="btn btn-main small" :href="app + '/signup'">Join free for the rest</a></div>
        <video controls preload="none" playsinline poster="/videos/intro-lesson.jpg">
          <source src="/videos/intro-lesson.mp4" type="video/mp4" /></video>
      </div>
      <div class="grid" style="grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))">
        <div v-for="m in modules" :key="m.name" class="card mod">
          <span class="pill">{{ m.name }}</span>
          <ol><li v-for="l in m.lessons" :key="l">{{ l }}</li></ol>
        </div>
      </div>
      <p style="text-align:center;margin-top:30px"><a class="btn btn-main" :href="app + '/courses'">Browse the lessons</a></p>
    </div>
  </section>
</template>
<script>
import { APP_URL, COURSE_TAG } from "@/siteConfig";
export default {
  data: () => ({ app: APP_URL, tag: COURSE_TAG, modules: [
    { name: "1 · Foundations of investing", lessons: ["Introduction to investing (free)", "Fundamental analysis", "Investing strategies", "Geopolitics and investments"] },
    { name: "2 · Foundations of trading", lessons: ["Charts and price action", "Technical indicators for swing trading", "Fundamentals with swing trades"] },
    { name: "3 · F&O trading (stocks)", lessons: ["Basics of F&O", "Strategies for stock F&O", "Risk management in F&O"] },
    { name: "4 · F&O trading (index)", lessons: ["Index trading strategies", "Index option strategies", "Geopolitical events and index trading"] },
    { name: "Broker guides", lessons: ["HDFC Securities: open and fund", "FYERS: open and fund"] },
    { name: "Positional course · US + India · EN / हिंदी / Hinglish", lessons: ["Positional trading vs investing", "A watchlist from the screens", "Entries: breakouts and pullbacks", "Stop-loss and position size in ₹ and $", "Exits and trailing stops", "Investing: quality and valuation", "One portfolio across India and the US", "The weekly review and journal"] },
    { name: "Skills course · psychology and indicators · EN / हिंदी / Hinglish", lessons: ["Fear and greed", "Losses and revenge trades", "Process over outcome", "Trends, support and resistance", "Moving averages", "RSI", "MACD", "Bollinger Bands", "Supertrend", "ATR and volatility", "Volume", "Fibonacci retracements", "Candlesticks", "Chart patterns", "Relative strength"] },
  ] }),
};
</script>
<style scoped>
.free { display: grid; grid-template-columns: 1fr 1.5fr; gap: 26px; align-items: center; margin-bottom: 26px; }
.free video { width: 100%; border-radius: 12px; background: #000; aspect-ratio: 16 / 9; }
.free h3 { margin: 12px 0 8px; font-size: 22px; }
@media (max-width: 860px) { .free { grid-template-columns: 1fr; } }
.mod ol { color: #cfd6ea; padding-left: 20px; margin: 14px 0 0; line-height: 1.8; font-size: 15px; }
</style>
