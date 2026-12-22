<template>
  <section id="services">
    <div class="wrap">
      <div class="eyebrow">What you get</div>
      <h2 class="sec-title">Learn, <em>practise</em>, review</h2>
      <p class="lead">Everything lives in one web app that installs on Android and iPhone. India data is shown 30 days later,
        as SEBI requires for education.</p>
      <div class="grid g3">
        <div v-for="s in items" :key="s.t" class="card"><div class="icon" v-html="s.i"></div><h3>{{ s.t }}</h3><p>{{ s.d }}</p></div>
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
export default {
  data: () => ({
    items: [
      { i: "&#127916;", t: "Video lessons", d: "The full course with captions, from investing basics to index options and broker account guides." },
      { i: "&#128200;", t: "Daily screens", d: "Momentum, reversals, ranges and fundamentals for India, the US and Australia, with stock pages and charts." },
      { i: "&#128172;", t: "Ask assistant", d: "Questions in plain words, answered from our data by an assistant that runs on our own server." },
      { i: "&#128269;", t: "20 chart patterns", d: "Engulfing, hammer, cup and handle, RSI, relative strength and more: which stocks show them today, for study." },
      { i: "&#127909;", t: "Live webinars", d: "On YouTube: monthly market trend (Bronze), twice a month (Silver), every week (Gold), with past and delayed examples." },
      { i: "&#128101;", t: "Members' Telegram group", d: "Discussion and education with other members. No calls, tips or targets." },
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
.steps { margin-top: 30px; }
.step { text-align: center; }
.step b { display: inline-grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; border: 2px solid var(--yellow); color: var(--yellow); font-size: 18px; }
.step h4 { margin: 12px 0 6px; letter-spacing: 1px; text-transform: uppercase; font-size: 14px; }
.step p { color: var(--mute); margin: 0; }
</style>
