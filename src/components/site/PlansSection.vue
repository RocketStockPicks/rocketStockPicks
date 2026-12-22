<template>
  <section id="plans">
    <div class="wrap">
      <div class="eyebrow">Pricing and plans</div>
      <h2 class="sec-title">Choose your <em>plan</em></h2>
      <div class="switch">
        <button v-for="t in ['bronze', 'silver', 'gold']" :key="t" :class="{ on: tier === t }" @click="tier = t">{{ plans[t].name }}</button>
        <span v-if="showAud" class="cur">
          <button :class="{ on: cur === 'inr' }" @click="cur = 'inr'">₹ INR</button>
          <button :class="{ on: cur === 'aud' }" @click="cur = 'aud'">A$ AUD</button>
        </span>
      </div>
      <div class="grid g4">
        <div v-for="(m, i) in months" :key="m" class="card plan" :class="{ rec: m === 3 }">
          <span v-if="m === 3" class="badge">Popular</span>
          <span v-if="m === 12" class="badge best">Best value</span>
          <div class="pname">{{ plans[tier].name }} · {{ label(m) }}</div>
          <div class="price">{{ money(plans[tier][cur][i]) }}</div>
          <div class="muted small">{{ perMonth(i, m) }}<span v-if="save(i, m)"> · save {{ save(i, m) }}%</span></div>
          <a class="btn" :class="m === 3 || m === 12 ? 'btn-main' : 'ghost'" :href="app + '/pay?tier=' + tier + '&months=' + m + '&currency=' + cur.toUpperCase()">Subscribe</a>
        </div>
      </div>
      <div class="grid inc">
        <div class="card"><h3>{{ plans[tier].name }} includes</h3><ul><li v-for="p in plans[tier].perks" :key="p">{{ p }}</li></ul></div>
        <div class="card"><h3>Free account</h3><ul><li v-for="p in free" :key="p">{{ p }}</li></ul>
          <a class="btn ghost small" :href="app + '/signup'">Join free</a></div>
      </div>
      <p class="muted small center">Pay by UPI or bank transfer in India. Plans start when we confirm the payment
        and never renew by themselves. Coupons on special days apply at checkout. You need a free account first:
        sign up with your mobile number, then choose a plan. See the <a :href="app + '/legal/refunds'">refund policy</a>.</p>
    </div>
  </section>
</template>
<script>
import { APP_URL, PLANS, MONTHS, FREE_PERKS, SHOW_AUD } from "@/siteConfig";
export default {
  data: () => ({ app: APP_URL, plans: PLANS, months: MONTHS, free: FREE_PERKS, tier: "silver", cur: "inr", showAud: SHOW_AUD }),
  methods: {
    label(m) { return m === 1 ? "1 month" : m + " months"; },
    money(v) { return this.cur === "inr" ? "₹" + v.toLocaleString("en-IN") : "A$" + v.toLocaleString("en-AU"); },
    perMonth(i, m) { return m === 1 ? "per month" : this.money(Math.round(this.plans[this.tier][this.cur][i] / m)) + " a month"; },
    save(i, m) { const one = this.plans[this.tier][this.cur][0] * m; return m > 1 ? Math.round((1 - this.plans[this.tier][this.cur][i] / one) * 100) : 0; },
  },
};
</script>
<style scoped>
.switch { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin: 0 0 34px; }
.switch button { background: #111a36; color: var(--mute); border: 1px solid var(--line); padding: 10px 22px; border-radius: 12px; font-weight: 700; cursor: pointer; }
.switch button.on { background: var(--blue); color: #fff; border-color: var(--blue); }
.switch .cur { display: flex; gap: 6px; margin-left: 14px; }
.switch .cur button { padding: 10px 14px; }
.plan { position: relative; display: flex; flex-direction: column; gap: 6px; }
.plan.rec { border-color: var(--blue); box-shadow: 0 0 0 1px var(--blue) inset; }
.badge { position: absolute; top: -1px; right: 18px; background: var(--blue); color: #fff; font-size: 11px; font-weight: 800; padding: 4px 10px; border-radius: 0 0 8px 8px; letter-spacing: 1px; text-transform: uppercase; }
.badge.best { background: var(--yellow); color: #1a1300; }
.pname { color: var(--mute); font-weight: 700; }
.price { font-size: 36px; font-weight: 900; color: var(--blue); }
.plan .btn { margin-top: 14px; text-align: center; }
.inc { grid-template-columns: 2fr 1fr; margin-top: 26px; }
.inc ul { padding-left: 18px; color: #d6dcef; line-height: 1.9; margin: 10px 0 14px; }
.center { text-align: center; margin-top: 22px; line-height: 1.7; }
.center a { color: var(--yellow); }
@media (max-width: 760px) { .inc { grid-template-columns: 1fr; } .switch .cur { margin-left: 0; } }
</style>
