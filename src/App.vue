<template>
  <v-app>
    <v-main style="background:#060a17">
      <router-view />
    </v-main>
  </v-app>
</template>

<script>
export default { name: "App" };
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
