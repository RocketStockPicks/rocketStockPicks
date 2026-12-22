<template>
  <section id="contact">
    <div class="wrap">
      <div class="eyebrow">Get in touch</div>
      <h2 class="sec-title">Let's <em>connect</em></h2>
      <p class="lead">Questions about the course, your account or a payment.</p>
      <div class="grid g5">
        <div class="card c"><div class="icon">&#9993;</div><h3>Email</h3>
          <p><a v-if="c.email" :href="'mailto:' + c.email">{{ c.email }}</a><span v-else>To be updated</span></p><p class="small">{{ c.hours }}</p></div>
        <div v-if="c.phone" class="card c"><div class="icon">&#9742;</div><h3>Phone</h3><p>{{ c.phone }}</p></div>
        <div class="card c"><div class="icon">&#9992;</div><h3>Telegram</h3><p><a :href="l.telegram" target="_blank" rel="noopener">@RocketStockPicks</a></p>
          <p class="small">Free education channel. Members get a private group inside the app.</p></div>
        <div class="card c"><div class="icon"><b>X</b></div><h3>X (Twitter)</h3><p><a :href="l.x" target="_blank" rel="noopener">@RocketStockPiks</a></p>
          <p class="small">Market education posts and updates.</p></div>
        <div class="card c"><div class="icon">&#128247;</div><h3>Instagram</h3><p><a :href="l.instagram" target="_blank" rel="noopener">@rocketstockpicks</a></p>
          <p class="small">Short lessons and charts.</p></div>
      </div>
      <p v-if="c.address" class="muted center">Office: {{ c.address }}</p>
    </div>
  </section>
</template>
<script>
import { CONTACTS, LINKS } from "@/siteConfig";
export default { data: () => ({ c: CONTACTS, l: LINKS }) };
</script>
<style scoped>
.g5 { display: grid; gap: 18px; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); }
.c { text-align: center; }
.c .icon { margin: 0 auto; }
.c a { color: var(--yellow); }
.center { text-align: center; margin-top: 20px; }
</style>
