<template>
  <div class="rsp">
    <SiteHeader />
    <HeroSection />
    <AboutSection />
    <CourseSection />
    <ServicesSection />
    <TestimonialsSection />
    <PlansSection />
    <ComplianceSection />
    <BlogSection />
    <FaqSection />
    <ContactSection />
    <SiteFooter />
  </div>
</template>

<script>
import "@/styles/site.css";
import SiteHeader from "@/components/site/SiteHeader.vue";
import HeroSection from "@/components/site/HeroSection.vue";
import AboutSection from "@/components/site/AboutSection.vue";
import CourseSection from "@/components/site/CourseSection.vue";
import ServicesSection from "@/components/site/ServicesSection.vue";
import TestimonialsSection from "@/components/site/TestimonialsSection.vue";
import PlansSection from "@/components/site/PlansSection.vue";
import ComplianceSection from "@/components/site/ComplianceSection.vue";
import BlogSection from "@/components/site/BlogSection.vue";
import FaqSection from "@/components/site/FaqSection.vue";
import ContactSection from "@/components/site/ContactSection.vue";
import SiteFooter from "@/components/site/SiteFooter.vue";
export default {
  name: "Home-page",
  components: { SiteHeader, HeroSection, AboutSection, CourseSection, ServicesSection, TestimonialsSection, PlansSection,
    ComplianceSection, BlogSection, FaqSection, ContactSection, SiteFooter },
};
</script>
