<template>
  <div class="riskbar" role="note" aria-label="Risk disclaimer">
    <a class="short" :href="app + '/legal/disclaimer'"><b>Disclaimer:</b> not SEBI-registered · education only, not advice ·
      trading and investing are risky; your demat money can go to zero · closed 12 AM–8 AM IST · <u>read all</u></a>
    <a class="track" :href="app + '/legal/disclaimer'">
      <span v-for="n in 2" :key="n" class="run" :aria-hidden="n === 2 ? 'true' : null"><b>Disclaimer:</b>
        <template v-for="(l, i) in en"> {{ l }} <i :key="'e' + i">●</i></template>
        <template v-for="(l, i) in hi"> <span :key="'h' + i" lang="hi">{{ l }}</span> <i :key="'hd' + i">●</i></template>
        {{ hours }} <i>●</i></span>
    </a>
  </div>
</template>

<script>
import { APP_URL, DISCLAIMER, DISCLAIMER_HI, SERVICE_HOURS } from "@/siteConfig";
export default { name: "RiskBar", data: () => ({ app: APP_URL, en: DISCLAIMER, hi: DISCLAIMER_HI, hours: SERVICE_HOURS }) };
</script>

<style scoped>
.riskbar { background: #3a0c0c; border-bottom: 2px solid #ff7a1a; overflow: hidden; font-size: 13px; line-height: 1.5; font-family: Inter, system-ui, sans-serif; }
.track { display: flex; width: max-content; color: #ffecd6; text-decoration: none; animation: riskscroll 260s linear infinite; }
.run { white-space: nowrap; padding: 5px 0 5px 24px; }
b { color: #ffc45c; }
i { color: #ff7a1a; font-style: normal; margin: 0 8px; }
.riskbar:hover .track { animation-play-state: paused; }
.short { display: none; color: #ffecd6; text-decoration: none; padding: 6px 12px; }
@keyframes riskscroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) { .track { display: none; } .short { display: block; } }
</style>
