<template>
  <section id="services">
    <div class="wrap">
      <div class="eyebrow">What you get</div>
      <h2 class="sec-title">Learn, <em>practise</em>, review</h2>
      <p class="lead">Everything lives in one web app that installs on Android and iPhone. India data is shown 30 days later,
        as SEBI requires for education.</p>
      <div class="grid g3">
        <a v-for="s in items" :key="s.t" class="card svc" :href="app + s.u"><div class="icon" v-html="s.i"></div><h3>{{ s.t }}</h3><p>{{ s.d }}</p>
          <span class="go">{{ s.go }} &rarr;</span></a>
      </div>
      <div class="card steps">
        <h3 style="text-align:center">How members use it</h3>
        <div class="grid g3">
          <div v-for="(s, i) in steps" :key="s.t" class="step"><b>{{ i + 1 }}</b><h4>{{ s.t }}</h4><p>{{ s.d }}</p></div>
        </div>
      </div>
    </div>
  </section>
</template>
<script>
import { APP_URL } from "@/siteConfig";
export default {
  data: () => ({
    app: APP_URL,
    items: [
      { i: "&#127916;", t: "Video lessons", u: "/courses", go: "See the lessons",
        d: "The full course with captions, from investing basics to index options, plus new positional and indicator courses in English, Hindi and Hinglish with subtitles in all three. Lesson 1 is free; Silver and Gold open every lesson." },
      { i: "&#128200;", t: "Daily screens", u: "/app", go: "Open the screens",
        d: "Momentum, reversals, ranges and fundamentals for India and the US. Free account: 1 screen, Bronze: 5, Silver and Gold: all 10 with stock pages and charts." },
      { i: "&#128172;", t: "Ask assistant", u: "/app/ask", go: "Ask a question",
        d: "Questions in plain words, answered from our data by an assistant that runs on our own server." },
      { i: "&#128269;", t: "20 chart patterns", u: "/app/patterns", go: "See the patterns",
        d: "Engulfing, hammer, cup and handle, RSI, relative strength and more: which stocks show them today, for study (Silver and Gold)." },
      { i: "&#127909;", t: "Live sessions", u: "/app/webinars", go: "See the schedule",
        d: "Live classes on US and Indian stocks using our ranking, with delayed data: monthly (Bronze), twice a month (Silver), every week (Gold). Calendar invites, reminders and replays." },
      { i: "&#128101;", t: "Members' Telegram group", u: "/account", go: "Join from your account",
        d: "Private groups for Bronze and for Silver and Gold members. Discussion and education; no calls, tips or targets." },
    ],
    steps: [
      { t: "Learn", d: "Watch a lesson and its key ideas." },
      { t: "Practise", d: "Find the idea in the screens, charts and patterns, and ask questions." },
      { t: "Review", d: "Study past and delayed examples in webinars and notes, then refine your own rules." },
    ],
  }),
};
</script>
<style scoped>
.svc { display: block; text-decoration: none; color: inherit; transition: transform .15s, border-color .15s; }
.svc:hover { transform: translateY(-3px); border-color: var(--yellow); }
.svc .go { display: inline-block; margin-top: 10px; color: var(--yellow); font-weight: 700; font-size: 14px; }
.steps { margin-top: 30px; }
.step { text-align: center; }
.step b { display: inline-grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; border: 2px solid var(--yellow); color: var(--yellow); font-size: 18px; }
.step h4 { margin: 12px 0 6px; letter-spacing: 1px; text-transform: uppercase; font-size: 14px; }
.step p { color: var(--mute); margin: 0; }
</style>
