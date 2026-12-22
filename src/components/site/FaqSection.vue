<template>
  <section id="faq">
    <div class="wrap narrow">
      <div class="eyebrow">FAQ</div>
      <h2 class="sec-title">Questions, <em>answered</em></h2>
      <div v-for="(f, i) in faqs" :key="i" class="card q" :class="{ open: open === i }" @click="open = open === i ? -1 : i">
        <div class="qh"><b>{{ f.q }}</b><span>{{ open === i ? "−" : "+" }}</span></div>
        <p v-if="open === i">{{ f.a }}</p>
      </div>
    </div>
  </section>
</template>
<script>
export default {
  data: () => ({ open: 0, faqs: [
    { q: "Do you give buy or sell calls?", a: "No. Rocket Stock Picks is education only. Screens, patterns and study lists show what the data says so you can learn to decide for yourself; they are not recommendations." },
    { q: "How do I join?", a: "Sign up with your mobile number (India or international) and email, then confirm the number on Telegram in under a minute. A free account opens lesson 1 and 2 questions; choose Bronze, Silver or Gold any time." },
    { q: "How do I pay?", a: "By UPI or bank transfer in India. Enter the payment reference after paying; we confirm it and start your plan, usually within a few hours." },
    { q: "Does my plan renew automatically?", a: "No. Plans are prepaid for 1, 3, 6 or 12 months. We remind you on Telegram 3 days before yours ends." },
    { q: "Why is Indian data 30 days old?", a: "SEBI's rules for education platforms require a delay on Indian market prices used in teaching. US and Australian data are not delayed." },
    { q: "Is there an app?", a: "Yes. The platform is a web app: open it on your phone and choose 'Add to Home screen' (Android) or Share > 'Add to Home Screen' (iPhone)." },
    { q: "What is the Ask assistant?", a: "Ask questions in plain words, such as 'cup and handle in US large caps' or 'what is RSI?'. Answers come from our own data, read by an assistant that runs on our own server." },
    { q: "What are the webinars?", a: "Live YouTube webinars explaining methods with past and delayed examples: Bronze gets a market-trend webinar once a month, Silver twice a month, Gold every week." },
  ] }),
};
</script>
<style scoped>
.narrow { max-width: 860px; }
.q { padding: 18px 22px; margin-bottom: 12px; cursor: pointer; }
.qh { display: flex; justify-content: space-between; gap: 12px; }
.qh span { color: var(--yellow); font-size: 22px; line-height: 1; }
.q p { margin-top: 12px !important; }
</style>
