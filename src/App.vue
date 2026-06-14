<script setup lang="ts">
import AppHeader from './components/AppHeader.vue'
import HeroSection from './components/HeroSection.vue'
import DisclaimerBanner from './components/DisclaimerBanner.vue'
import FeatureInstall from './components/FeatureInstall.vue'
import FeatureTheme from './components/FeatureTheme.vue'
import FeatureOpenSource from './components/FeatureOpenSource.vue'
import DownloadList from './components/DownloadList.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <AppHeader />
    <main class="flex-1">
      <HeroSection />
      <DisclaimerBanner />
      <FeatureInstall />
      <FeatureTheme />
      <FeatureOpenSource />
      <DownloadList />
    </main>
    <AppFooter />
  </div>
</template>
