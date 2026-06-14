<script setup lang="ts">
import { useHMCLStatus } from '../composables/useHMCLStatus'
import VersionCard from './VersionCard.vue'

const { releases, loading, error, retry } = useHMCLStatus()
</script>

<template>
  <section id="download" aria-labelledby="download-heading" class="py-14 sm:py-20">
    <div class="max-w-2xl mx-auto px-4 sm:px-6">
      <div class="text-center mb-10">
        <h2 id="download-heading" class="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">下载 Hello Minecraft! Launcher</h2>
        <p class="text-gray-500">选择适合你平台的版本开始 Minecraft 之旅</p>
      </div>

      <div v-if="loading" class="space-y-3">
        <div v-for="i in 3" :key="i" class="bg-white border border-gray-200 rounded p-5 animate-pulse">
          <div class="h-6 w-32 bg-gray-200 rounded mb-4" />
          <div class="flex gap-3 flex-wrap">
            <div class="h-12 w-44 bg-gray-200 rounded" />
            <div class="h-12 w-44 bg-gray-200 rounded" />
            <div class="h-12 w-44 bg-gray-200 rounded" />
          </div>
        </div>
      </div>

      <div v-else-if="error" class="text-center py-12">
        <p class="text-red-600 mb-4">加载失败：{{ error }}</p>
        <button
          @click="retry"
          class="px-5 py-2.5 text-sm font-semibold text-[#477a32] bg-white border-2 border-[#477a32] rounded hover:bg-[#477a32] hover:text-white transition-colors"
        >
          重新加载
        </button>
      </div>

      <div v-else class="space-y-3">
        <VersionCard
          v-for="(release, idx) in releases"
          :key="release.tag_name"
          :release="release"
          :default-expanded="idx === 0"
        />
      </div>
    </div>
  </section>
</template>
