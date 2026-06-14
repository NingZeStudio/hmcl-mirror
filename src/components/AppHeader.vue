<script setup lang="ts">
import { ref } from 'vue'

const menuOpen = ref(false)

function closeMenu() {
  menuOpen.value = false
}
</script>

<template>
  <header aria-label="网站头部" class="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
      <a href="#" class="text-lg font-bold text-gray-900 hover:text-[#477a32] transition-colors tracking-tight">
        Hello Minecraft! Launcher
      </a>

      <nav class="hidden md:flex items-center gap-8 text-sm">
        <a href="#download" class="text-gray-600 hover:text-[#477a32] transition-colors font-medium">下载</a>
        <a href="https://docs.hmcl.net/" target="_blank" rel="noopener" class="text-gray-600 hover:text-[#477a32] transition-colors font-medium">文档</a>
        <a href="https://github.com/HMCL-dev/HMCL" target="_blank" rel="noopener" class="text-gray-600 hover:text-[#477a32] transition-colors font-medium">GitHub</a>
      </nav>

      <button
        class="md:hidden p-2"
        aria-label="展开菜单"
        @click="menuOpen = !menuOpen"
      >
        <span class="block w-5 h-0.5 bg-gray-700 rounded mb-1.5" />
        <span class="block w-5 h-0.5 bg-gray-700 rounded mb-1.5" />
        <span class="block w-5 h-0.5 bg-gray-700 rounded" />
      </button>
    </div>

    <Teleport to="body">
      <Transition name="drawer">
        <div v-if="menuOpen" class="fixed inset-0 z-40 md:hidden">
          <div class="absolute inset-0 bg-black/40" @click="closeMenu" />
          <div class="absolute top-0 right-0 h-full w-[260px] bg-white shadow-xl p-6 pt-20">
            <nav class="flex flex-col gap-5 text-base font-medium">
              <a href="#download" class="text-gray-700 hover:text-[#477a32] transition-colors py-2" @click="closeMenu">下载</a>
              <a href="https://docs.hmcl.net/" target="_blank" rel="noopener" class="text-gray-700 hover:text-[#477a32] transition-colors py-2" @click="closeMenu">文档</a>
              <a href="https://github.com/HMCL-dev/HMCL" target="_blank" rel="noopener" class="text-gray-700 hover:text-[#477a32] transition-colors py-2" @click="closeMenu">GitHub</a>
            </nav>
          </div>
        </div>
      </Transition>
    </Teleport>
  </header>
</template>

<style scoped>
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.25s ease;
}
.drawer-enter-active > :last-child,
.drawer-leave-active > :last-child {
  transition: transform 0.25s ease;
}
.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}
.drawer-enter-from > :last-child,
.drawer-leave-to > :last-child {
  transform: translateX(100%);
}
</style>
