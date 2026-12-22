<template>
  <section v-if="mode !== 'off' && cards.length" id="testimonials">
    <div class="wrap">
      <div class="eyebrow">Members</div>
      <h2 class="sec-title">Hear from our <em>subscribers</em></h2>
      <p class="lead">What members have said about us. Personal experiences only; past results do not promise future results.</p>
    </div>
    <div class="wrap slider">
      <button v-if="overflow" class="nav prev" aria-label="Previous" @click="go(-1)">&#8249;</button>
      <div ref="track" class="track" :class="{ fit: !overflow }" @mouseenter="hold = true" @mouseleave="hold = false" @touchstart.passive="hold = true">
        <div v-for="(c, i) in cards" :key="i" class="card t" :class="{ shot: c.shot }">
          <template v-if="c.shot"><img :src="c.src" alt="Post on X about Rocket Stock Picks" loading="lazy" /></template>
          <template v-else>
            <img class="face" :src="c.src" alt="" loading="lazy" />
            <h3>{{ c.name }}</h3>
            <p>&ldquo;{{ c.text }}&rdquo;</p>
          </template>
        </div>
      </div>
      <button v-if="overflow" class="nav next" aria-label="Next" @click="go(1)">&#8250;</button>
    </div>
  </section>
</template>
<script>
import { SHOW_TESTIMONIALS, TESTIMONIALS, TESTIMONIAL_SHOTS } from "@/siteConfig";
const pic = (f) => require("@/assets/" + f);
export default {
  data: () => ({ mode: SHOW_TESTIMONIALS, hold: false, timer: null, overflow: true }),
  computed: {
    cards() {
      const q = this.mode === "all" ? TESTIMONIALS.filter((t) => t.show).map((t) => ({ name: t.name, text: t.text, src: pic(t.img) })) : [];
      const s = TESTIMONIAL_SHOTS.map((f) => ({ shot: true, src: pic(f) }));
      return q.concat(s);
    },
  },
  mounted() {
    this.measure();
    window.addEventListener("resize", this.measure);
    const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!still) this.timer = setInterval(() => { if (!this.hold) this.go(1); }, 5000);
  },
  beforeDestroy() { clearInterval(this.timer); window.removeEventListener("resize", this.measure); },
  methods: {
    measure() { this.$nextTick(() => { const t = this.$refs.track; this.overflow = !!t && t.scrollWidth > t.clientWidth + 5; }); },
    go(dir) {
      const t = this.$refs.track;
      if (!t || !this.overflow) return;
      const step = (t.querySelector(".t") || { offsetWidth: 320 }).offsetWidth + 22;
      const atEnd = t.scrollLeft + t.clientWidth >= t.scrollWidth - 5;
      const atStart = t.scrollLeft <= 5;
      if (dir > 0 && atEnd) t.scrollTo({ left: 0, behavior: "smooth" });
      else if (dir < 0 && atStart) t.scrollTo({ left: t.scrollWidth, behavior: "smooth" });
      else t.scrollBy({ left: dir * step, behavior: "smooth" });
    },
  },
};
</script>
<style scoped>
.slider { position: relative; }
.track { display: flex; gap: 22px; overflow-x: auto; scroll-snap-type: x mandatory; scroll-behavior: smooth;
  padding: 6px 2px 14px; scrollbar-width: thin; }
.track > .t { scroll-snap-align: start; }
.track.fit { justify-content: center; overflow-x: visible; }
.nav { position: absolute; top: 50%; transform: translateY(-50%); z-index: 2; width: 42px; height: 42px; border-radius: 50%;
  border: 1px solid #2a3660; background: rgba(8, 14, 34, .92); color: #fff; font-size: 26px; line-height: 1; cursor: pointer; }
.nav:hover { border-color: var(--yellow); color: var(--yellow); }
.prev { left: -8px; } .next { right: -8px; }
@media (max-width: 760px) { .nav { display: none; } }
.t { width: 320px; flex: 0 0 auto; text-align: center; }
.t .face { width: 92px; height: 92px; border-radius: 50%; object-fit: cover; border: 3px solid var(--yellow); }
.t h3 { margin: 12px 0 8px; }
.t p { color: var(--mute); line-height: 1.6; font-size: 15px; }
.t.shot { padding: 10px; background: #fff; }
.t.shot img { width: 100%; max-height: 430px; object-fit: cover; object-position: top; border-radius: 10px; display: block; }
</style>
