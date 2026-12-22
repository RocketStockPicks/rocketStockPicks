<template>
  <section v-if="mode !== 'off' && cards.length" id="testimonials">
    <div class="wrap">
      <div class="eyebrow">Members</div>
      <h2 class="sec-title">Hear from our <em>subscribers</em></h2>
      <p class="lead">What members have said about us. Personal experiences only; past results do not promise future results.</p>
    </div>
    <div class="track-wrap">
      <div class="track" :class="{ still: cards.length < 3 }">
        <div v-for="(c, i) in loop" :key="i" class="card t" :class="{ shot: c.shot }">
          <template v-if="c.shot"><img :src="c.src" alt="Post on X about Rocket Stock Picks" loading="lazy" /></template>
          <template v-else>
            <img class="face" :src="c.src" alt="" loading="lazy" />
            <h3>{{ c.name }}</h3>
            <p>&ldquo;{{ c.text }}&rdquo;</p>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>
<script>
import { SHOW_TESTIMONIALS, TESTIMONIALS, TESTIMONIAL_SHOTS } from "@/siteConfig";
const pic = (f) => require("@/assets/" + f);
export default {
  data: () => ({ mode: SHOW_TESTIMONIALS }),
  computed: {
    cards() {
      const q = this.mode === "all" ? TESTIMONIALS.filter((t) => t.show).map((t) => ({ name: t.name, text: t.text, src: pic(t.img) })) : [];
      const s = TESTIMONIAL_SHOTS.map((f) => ({ shot: true, src: pic(f) }));
      return q.concat(s);
    },
    loop() { return this.cards.length < 3 ? this.cards : this.cards.concat(this.cards); },
  },
};
</script>
<style scoped>
.track-wrap { overflow: hidden; padding: 6px 0 10px; mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); }
.track { display: flex; gap: 22px; width: max-content; animation: slide 55s linear infinite; padding-left: 22px; }
.track:hover { animation-play-state: paused; }
.track.still { animation: none; margin: 0 auto; }
@keyframes slide { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) { .track { animation: none; flex-wrap: wrap; width: auto; justify-content: center; } }
.t { width: 320px; flex: 0 0 auto; text-align: center; }
.t .face { width: 92px; height: 92px; border-radius: 50%; object-fit: cover; border: 3px solid var(--yellow); }
.t h3 { margin: 12px 0 8px; }
.t p { color: var(--mute); line-height: 1.6; font-size: 15px; }
.t.shot { padding: 10px; background: #fff; }
.t.shot img { width: 100%; max-height: 430px; object-fit: cover; object-position: top; border-radius: 10px; display: block; }
</style>
