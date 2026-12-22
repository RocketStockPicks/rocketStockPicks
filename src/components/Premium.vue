<template>

  <v-container  class="lighten-5" >
    <div class="content" >
    <h2 class="lighten-5" style="color:black;margin-bottom:2%;margin-top:2%">SET YOUR EXPECTATIONS RIGHT</h2>
    <v-divider></v-divider>
    <v-row max-width="100%" >
      <v-col cols="12" sm="6">
        <v-card class=" mx-auto" max-width="100%" tile>
          <v-list lines="two">
            <h3 style="color:green;"> WHAT TO EXPECT</h3>
            <v-list-item
              class="text-black"
              v-for="item in items"
              :key="item.expected"
             :v-if="item.expected != null"
            >
              <v-list-item-icon  v-if="item.expected != null" style="margin-left:0%">
               <i class="fa-solid fa-check"></i>
              </v-list-item-icon>
              <v-list-item-content style="margin-left:0%">
                <v-list-item-title class="text-wrap text-left">{{ item.expected }}</v-list-item-title>
              </v-list-item-content>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" >
        <v-card class="mx-auto" max-width="100%" min-height="100%" tile>
          <v-list lines="two">
            <h3 class="align-left" style="color:orange;"> WHAT NOT TO EXPECT</h3>
            <v-list-item
              class="text-black"
              v-for="item in items"
              :key="item.unexpected"
            >
              <v-list-item-icon style="margin-left:0%"> 
               <i class="fa-solid fa-xmark"></i>
              </v-list-item-icon>
              <v-list-item-content style="margin-left:0%">
                <v-list-item-title class="text-left text-wrap"> {{ item.unexpected }}</v-list-item-title>
              </v-list-item-content>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="join-button" max-width="100%" align="center" justify="space-around" >
      <v-btn :href="app + '/signup'" large class="orange darken-2" style="color: white" >
        <b>JOIN {{ tag }}</b></v-btn>
      <v-btn href="https://t.me/RocketStockPicks" large outlined style="color: #1d6fa5" >
        <b>FREE TELEGRAM CHANNEL (EDUCATION UPDATES)</b> <v-icon>fab fa-telegram </v-icon></v-btn>
    </v-row>
    </div>
  </v-container>
</template>
<script>
import { APP_URL, COURSE_TAG } from "@/siteConfig";
export default {
  data() {
    return {
      app: APP_URL,
      tag: COURSE_TAG,
      items: [
        {
          expected:
            "Focus on learning price-action and simple trading strategies",
          unexpected: "No portfolio management, account handling or tips",
        },
        {
          expected:
            "Lessons on technical analysis with past, delayed examples, and stocks to study (never buy/sell calls)",
          unexpected: "No promises on making money",
        },
        {
          expected:
            "Video lessons, live YouTube webinars for Gold, and a private members' Telegram group",
          unexpected: "No obligation on number of learning posts",
        },
        {
          expected:
            "Monthly plans (Silver / Gold), prepaid; no auto-renewal",
          unexpected: "Spoon feeding, learn basic before you join",
        },
        {
          
          unexpected: "Refund of the monthly fee (see the refund policy)",
        },
      ],
    };
  },
};
</script>
<style scoped>
.join-button{
    margin-top: 30px;

}
.align-left{
    -ms-text-align-last: left;
  
}
</style>