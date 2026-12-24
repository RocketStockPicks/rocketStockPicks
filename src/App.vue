<template>
  <v-app>
    <v-main style="background:#060a17">
      <RiskBar />
      <router-view />
    </v-main>
  </v-app>
</template>

<script>
import RiskBar from "@/components/site/RiskBar.vue";
export default { name: "App", components: { RiskBar } };
</script>
<style>
body,
html {
  height: 100%;
  margin: 0;
  background: #060a17;
  scroll-behavior: smooth;
}
</style>
