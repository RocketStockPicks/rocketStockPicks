<template>
  <div class="containers">
    <div class="nav-row">
      <v-btn class="mx-1" text style="color: white" @click="scrollItem('top')"><h3>Home</h3></v-btn>
      <v-btn class="mx-1" text style="color: white" @click="scrollItem('about-us')"><h3>About</h3></v-btn>
      <v-btn class="mx-1" text style="color: white" @click="scrollItem('course')"><h3>Course</h3></v-btn>
      <v-btn class="mx-1" text style="color: white" :href="app + '/courses'"><h3>Lessons</h3></v-btn>
      <v-btn class="mx-1" text style="color: white" :href="app + '/pricing'"><h3>Plans</h3></v-btn>
      <v-btn class="mx-1" text style="color: white" :href="app + '/login'"><h3>Log in</h3></v-btn>
      <v-btn class="mx-1 join-btn" depressed :href="app + '/signup'"><b>Join free</b></v-btn>
    </div>
    <div class="nav-bar" id="top">
      <img class="rocket-image" src="../assets/up.gif" alt="Rocket Stock Picks" />
    </div>
  </div>
</template>

<script>
import { APP_URL } from "@/siteConfig";
export default {
  data: () => ({ app: APP_URL }),
  methods: {
    scrollItem(ref) {
      const el = document.getElementById(ref);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    },
  },
};
</script>

<style>
.round {
  border-radius: 100%;
}
.containers {
  background-color: black;
  background-size: cover;
  justify-content: center;
}
.nav-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  padding: 4px 0;
}
.join-btn {
  background-color: #ea580c !important;
  color: white !important;
}
.main-contents {
  background-color: rgb(46, 45, 45);
}
.rocket-image {
  height: 100%;
  width: 100%;
  max-height: 600px;
  object-fit: fill;
}
.nav-bar {
  object-fit: fill;
}
.nav-btn {
  transform-style: flat;
}
</style>
