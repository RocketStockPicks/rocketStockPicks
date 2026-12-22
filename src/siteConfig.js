// Everything you may want to change on the main website is here. Edit, commit, and GitHub Actions
// rebuilds the site in 2-3 minutes. Keep prices the same as vm_setup\vm.settings.psd1 (the app).
export const BRAND = "Rocket Stock Picks";
export const LEGAL_NAME = "M/S Rocket Traders"; // the business that runs Rocket Stock Picks
export const APP_URL = "https://app.rocketstockpicks.co.in"; // the portal / app on the Azure VM
export const COURSE_TAG = "#RocketTradersCourse";

// Plans: price for 1, 3, 6 and 12 months (prepaid, no auto-renewal)
export const MONTHS = [1, 3, 6, 12];
export const PLANS = {
  bronze: {
    name: "Bronze",
    inr: [2999, 7999, 14999, 26999],
    aud: [49, 129, 249, 449],
    perks: [
      "Lesson 1 of the course",
      "5 daily screens: India and US",
      "Bronze members' Telegram group",
      "Live market-trend webinar once a month",
      "Ask assistant: 1 basic question a day",
    ],
  },
  silver: {
    name: "Silver",
    inr: [9999, 26999, 49999, 89999],
    aud: [169, 449, 829, 1499],
    perks: [
      "Every video lesson of the course",
      "All 10 daily screens: India and US",
      "Stock pages with charts",
      "20 chart patterns and stocks to study",
      "Ask assistant: 5 questions a day",
      "Live YouTube webinars twice a month",
      "Silver & Gold members' Telegram group",
    ],
  },
  gold: {
    name: "Gold",
    inr: [24999, 69999, 129999, 229999],
    aud: [419, 1169, 2169, 3829],
    perks: [
      "Everything in Silver",
      "Ask assistant: 10 advanced questions a day",
      "Live YouTube webinars every week",
      "Options study notes (30 days after the trade)",
      "Gold members' Telegram group",
      "Member support",
    ],
  },
};
// A$ prices and the INR / AUD switch: hidden while false.
export const SHOW_AUD = false;
// Free account (no plan): what anyone gets after verifying a mobile number.
export const FREE_PERKS = ["Lesson 1 of the course", "1 daily screen: Near 52-week high", "2 questions to the Ask assistant, once per number and email", "Verified with your mobile number"];

// Contacts. The only contact shown on the site is this email. Columns with no names, addresses or
// numbers are left out of the escalation matrix; an empty email there falls back to this one.
export const CONTACTS = {
  email: "rocketstockpicks24@gmail.com",
  phone: "",               // empty = no phone shown anywhere
  hours: "Mon-Fri 10:00 AM - 6:00 PM IST",
  address: "",
  escalation: [
    { level: "Customer Care", name: "", address: "", phone: "", email: "", hours: "Mon-Fri 10 AM - 6 PM" },
    { level: "Compliance Officer", name: "", address: "", phone: "", email: "", hours: "Mon-Fri 10 AM - 6 PM" },
    { level: "Principal Officer", name: "", address: "", phone: "", email: "", hours: "Mon-Fri 10 AM - 6 PM" },
  ],
};

// SEBI Research Analyst details. Leave regNo "" while the service is education only; the site then
// shows the education disclaimer. Fill these ONLY with the registration of the person or company that
// actually provides and is responsible for the research service on this website.
export const SEBI = {
  regNo: "",                // e.g. INH000000000
  name: "",                 // registered name exactly as on the SEBI certificate
  type: "Research Analyst",
  bseEnlistment: "",        // RAASB (BSE) enlistment number
  validity: "",             // e.g. "Perpetual" or the date
  regionalOffice: "",       // SEBI regional office address for your state
  complaints: [            // monthly complaints data (mandatory to publish once registered)
    // { month: "Dec 2026", received: 0, resolved: 0, pending: 0, reasons: "-" },
  ],
};

export const LINKS = {
  telegram: "https://t.me/RocketStockPicks",
  x: "https://x.com/RocketStockPiks",
  instagram: "https://www.instagram.com/rocketstockpicks",
  scores: "https://scores.sebi.gov.in",
  odr: "https://smartodr.in/login",
  sebiRaList: "https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doRecognisedFpi=yes&intmId=14",
};
export const COPYRIGHT_APP_NO = "202231038788"; // RamBaan Strategy copyright application number

// Testimonials: "all" = quotes and X screenshots, "screenshots" = X screenshots only, "off" = hidden.
// Note: quotes that praise "guidance", profits or predictions describe advice, not education, so they
// sit badly with an education-only site, and SEBI's advertisement code bans testimonials once you are a
// registered RA. Get each person's permission to show their name and photo. Set show: false to drop one.
export const SHOW_TESTIMONIALS = "all";
export const TESTIMONIALS = [
  { name: "Mrs. Tiwari (Engg)", img: "Tiwari.jpg", show: true,
    text: "Stock selection and highlighting is an niche expertise, and an important element of RocketStockPicks. They showcase Results and Value. They highlight the outcomes they deliver and the value to the clients. I am a happy investor under their guidance." },
  { name: "Mrs. Kumari (IT Manager)", img: "Kumari.png", show: true,
    text: "My first trading experience with your guidance is amazing. You figured out the way to convert loss into profit on quite a few occasions. I would like to thank you for all your efforts. I do hope we share great success together, keep up the good work." },
  { name: "Mr. Sinha (ABM, LIC India)", img: "Sinha.png", show: true,
    text: "Prediction of Swing well before anyone's prediction is amazing and gives you good RR. Thanks and best wishes @RocketStockPicks" },
];
// Screenshots of X posts shown after the quotes, e.g. ["testimonial-twitter1.jpeg"]. Empty = none.
export const TESTIMONIAL_SHOTS = [];

// Page-view counter from hitwebcounter.com (free). Same counter id as the old site, so the count carries on.
// Empty string = no counter. It loads an image from their server, so mention it in the privacy policy.
export const VIEW_COUNTER = "https://hitwebcounter.com/counter/counter.php?page=11793020&style=0023&nbdigits=8&type=page&initCount=0";
// YouTube Data API key from the repository variable YT_API_KEY (restrict it to your domain).
export const YT_KEY = process.env.VUE_APP_YT_KEY || "";
