<template>
  <section id="compliance">
    <div class="wrap">
      <div class="eyebrow">Compliance and legal</div>
      <h2 class="sec-title">Transparency and <em>grievance redressal</em></h2>
      <div class="tabs">
        <button v-for="t in tabs" :key="t.id" :class="{ on: tab === t.id }" @click="tab = t.id">{{ t.label }}</button>
      </div>

      <div v-if="tab === 'escalation'" class="card">
        <h3>Grievance redressal / escalation matrix</h3>
        <p>If you have a complaint, contact Customer Care first. If it is not resolved within 7 working days, escalate to the
          Compliance Officer, then to the Principal Officer. We aim to resolve every complaint within 21 days.</p>
        <div class="tablewrap" style="margin-top:18px"><table>
          <tr><th>Designation</th><th v-if="has('name')">Contact person</th><th v-if="has('address')">Address</th><th v-if="has('phone')">Contact no.</th><th>Email</th><th>Working hours</th></tr>
          <tr v-for="e in contacts.escalation" :key="e.level"><td><b>{{ e.level }}</b></td><td v-if="has('name')">{{ v(e.name) }}</td><td v-if="has('address')">{{ v(e.address) }}</td>
            <td v-if="has('phone')">{{ v(e.phone) }}</td><td><a v-if="e.email || contacts.email" :href="'mailto:' + (e.email || contacts.email)">{{ e.email || contacts.email }}</a><span v-else class="muted">To be updated</span></td><td>{{ e.hours }}</td></tr>
        </table></div>
        <p v-if="registered" class="small" style="margin-top:14px">Still not satisfied? Lodge a complaint on
          <a :href="links.scores" target="_blank" rel="noopener">SEBI SCORES 2.0</a>, then use the
          <a :href="links.odr" target="_blank" rel="noopener">SMART ODR</a> portal for online conciliation and arbitration.</p>
        <p v-else class="small muted" style="margin-top:14px">Rocket Stock Picks is an education platform and is not a SEBI-registered
          intermediary, so SEBI SCORES and SMART ODR do not cover our services. Unresolved complaints about fees can go to the
          consumer helpline (consumerhelpline.gov.in).</p>
      </div>

      <div v-if="tab === 'sebi'" class="card">
        <template v-if="registered">
          <h3>SEBI registration details</h3>
          <div class="tablewrap"><table>
            <tr><td>Registered name</td><td>{{ sebi.name }}</td></tr>
            <tr><td>Registration type</td><td>{{ sebi.type }}</td></tr>
            <tr><td>SEBI registration no.</td><td><b>{{ sebi.regNo }}</b></td></tr>
            <tr><td>BSE (RAASB) enlistment no.</td><td>{{ v(sebi.bseEnlistment) }}</td></tr>
            <tr><td>Validity</td><td>{{ v(sebi.validity) }}</td></tr>
            <tr><td>SEBI regional office</td><td>{{ v(sebi.regionalOffice) }}</td></tr>
          </table></div>
          <p class="small muted" style="margin-top:14px">Registration granted by SEBI, enlistment with RAASB and certification from NISM in
            no way guarantee the performance of the intermediary or provide any assurance of returns to investors. Investment in
            securities market is subject to market risks. Read all related documents carefully before investing. Check the
            registration on the <a :href="links.sebiRaList" target="_blank" rel="noopener">SEBI list of Research Analysts</a>.</p>
          <h3 style="margin-top:22px">Investor complaints data</h3>
          <div class="tablewrap"><table>
            <tr><th>Month</th><th>Received</th><th>Resolved</th><th>Pending</th><th>Reasons for pending</th></tr>
            <tr v-for="c in sebi.complaints" :key="c.month"><td>{{ c.month }}</td><td>{{ c.received }}</td><td>{{ c.resolved }}</td><td>{{ c.pending }}</td><td>{{ c.reasons }}</td></tr>
            <tr v-if="!sebi.complaints.length"><td colspan="5" class="muted">To be published monthly.</td></tr>
          </table></div>
        </template>
        <template v-else>
          <h3>Registration status</h3>
          <p>Rocket Stock Picks is an <b>education platform</b>. We are <b>not registered with SEBI</b> as a Research Analyst or
            Investment Adviser. We do not give buy or sell recommendations, price targets, stop-losses, tips or portfolio advice,
            and we never handle client accounts or funds. Indian market data on the platform is shown with a 30-day delay.</p>
          <p class="small muted" style="margin-top:12px">Before you pay anyone for stock tips, check their registration on the
            <a :href="links.sebiRaList" target="_blank" rel="noopener">SEBI list of Research Analysts</a>.</p>
        </template>
      </div>

      <div v-if="tab === 'disclaimer'" class="card">
        <h3>Disclaimer</h3>
        <ul class="pol">
          <li v-for="(l, i) in disclaimer" :key="i">{{ l }}</li>
          <li>Screens, chart patterns, study lists and Ask answers describe past and current data; stocks shown for study may move
            against the pattern, and we may hold positions in them. SEBI's study found that most individual F&amp;O traders lose money.
            Past performance does not guarantee future results.</li>
          <li><b>Service hours:</b> {{ hours }}</li>
        </ul>
        <p lang="hi"><span v-for="(l, i) in disclaimerHi" :key="'h' + i">{{ l }} </span></p>
      </div>

      <div v-if="tab === 'policies'" class="card">
        <h3>Policies</h3>
        <ul class="pol">
          <li><a :href="app + '/legal/terms'">Terms of use</a></li>
          <li><a :href="app + '/legal/privacy'">Privacy policy</a> (how we store your mobile number and email)</li>
          <li><a :href="app + '/legal/refunds'">Refund and cancellation policy</a></li>
          <li><a :href="app + '/legal/disclaimer'">Full disclaimer</a></li>
          <li v-if="registered"><a :href="app + '/legal/investor-charter'">Investor charter (Research Analysts)</a></li>
        </ul>
      </div>
    </div>
  </section>
</template>
<script>
import { APP_URL, CONTACTS, SEBI, LINKS, DISCLAIMER, DISCLAIMER_HI, SERVICE_HOURS } from "@/siteConfig";
export default {
  data: () => ({ app: APP_URL, contacts: CONTACTS, sebi: SEBI, links: LINKS, tab: "escalation",
    tabs: [{ id: "escalation", label: "Escalation matrix" }, { id: "sebi", label: "SEBI status" },
      { id: "disclaimer", label: "Disclaimer" }, { id: "policies", label: "Policies" }],
    disclaimer: DISCLAIMER, disclaimerHi: DISCLAIMER_HI, hours: SERVICE_HOURS }),
  computed: { registered() { return !!this.sebi.regNo; } },
  mounted() {
    if (location.hash === "#escalation-matrix") { this.tab = "escalation"; this.$nextTick(() => this.$el.scrollIntoView()); }
  },
  methods: { v(x) { return x || "To be updated"; }, has(f) { return this.contacts.escalation.some((e) => e[f]); } },
};
</script>
<style scoped>
.tabs { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin-bottom: 22px; }
.tabs button { background: #111a36; color: var(--mute); border: 1px solid var(--line); padding: 10px 18px; border-radius: 12px; font-weight: 700; cursor: pointer; }
.tabs button.on { background: var(--yellow); color: #1a1300; border-color: var(--yellow); }
.card a { color: var(--yellow); }
.pol { line-height: 2; padding-left: 18px; }
</style>
