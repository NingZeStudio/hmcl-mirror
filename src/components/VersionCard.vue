<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Release, Asset } from '../types'

const props = defineProps<{
  release: Release
  defaultExpanded: boolean
}>()

const expanded = ref(props.defaultExpanded)

function formatSize(bytes: number): string {
  const mb = bytes / (1024 * 1024)
  return mb >= 1 ? mb.toFixed(0) + ' MB' : (bytes / 1024).toFixed(0) + ' KB'
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

function ext(name: string): string {
  return '.' + (name.split('.').pop() || '')
}

type Group = { key: string; label: string; assets: Asset[] }

const groups = computed<Group[]>(() => {
  const map: Record<string, Asset[]> = {}
  for (const a of props.release.assets) {
    const e = ext(a.name)
    const k = e === '.sh' || e === '.deb' ? 'linux' : e
    if (!map[k]) map[k] = []
    map[k].push(a)
  }

  const order: { key: string; label: string }[] = [
    { key: '.exe', label: 'Windows' },
    { key: '.jar', label: 'macOS / 通用' },
    { key: 'linux', label: 'Linux' },
  ]

  return order
    .filter(g => map[g.key]?.length)
    .map(g => ({ ...g, assets: map[g.key] }))
})

const selectedKey = ref(groups.value[0]?.key || '')
const selectedGroup = computed(() => groups.value.find(g => g.key === selectedKey.value))

function selectGroup(key: string) {
  selectedKey.value = key
}

const copied = ref('')

function copy(text: string) {
  const done = () => {
    copied.value = text.length > 60 ? '已复制命令' : '已复制链接'
    setTimeout(() => { copied.value = '' }, 2000)
  }
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done))
  } else {
    fallbackCopy(text, done)
  }
}

function fallbackCopy(text: string, cb: () => void) {
  const ta = document.createElement('textarea')
  ta.value = text
  ta.style.position = 'fixed'
  ta.style.opacity = '0'
  document.body.appendChild(ta)
  ta.select()
  try { document.execCommand('copy'); cb() } catch { /* ignore */ }
  document.body.removeChild(ta)
}
</script>

<template>
  <div class="bg-white border border-gray-200 rounded overflow-hidden">
    <button
      @click="expanded = !expanded"
      class="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition-colors"
    >
      <div class="flex items-center gap-3 min-w-0">
        <span class="text-lg font-bold text-gray-900">{{ release.name }}</span>
        <span
          v-if="defaultExpanded"
          class="text-xs font-bold px-2 py-0.5 rounded-sm bg-[#477a32] text-white"
        >
          最新
        </span>
        <span class="text-sm text-gray-400 tabular-nums">{{ formatDate(release.published_at) }}</span>
      </div>
      <svg
        class="w-5 h-5 text-gray-400 shrink-0 transition-transform duration-200 ml-3"
        :class="{ 'rotate-180': expanded }"
        fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/>
      </svg>
    </button>

    <div v-show="expanded" class="border-t border-gray-100">
      <div class="flex border-b border-gray-100 overflow-x-auto">
        <button
          v-for="g in groups"
          :key="g.key"
          @click="selectGroup(g.key)"
          class="shrink-0 px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px"
          :class="selectedKey === g.key
            ? 'text-[#477a32] border-[#477a32]'
            : 'text-gray-500 border-transparent hover:text-gray-700 hover:border-gray-300'"
        >
          {{ g.label }}
        </button>
      </div>

      <div class="p-5">
        <div
          v-for="asset in selectedGroup?.assets || []"
          :key="asset.name"
          class="mb-3 last:mb-0"
        >
          <div class="flex items-center justify-between gap-4 mb-2">
            <div class="min-w-0">
              <div class="text-sm font-medium text-gray-700 truncate">
                {{ asset.name }}
              </div>
              <div class="text-xs text-gray-400 mt-0.5">
                {{ formatSize(asset.size) }}
              </div>
            </div>
            <a
              :href="asset.url"
              target="_blank"
              rel="noopener"
              class="shrink-0 inline-block px-6 py-2 text-sm font-semibold text-white bg-[#477a32] hover:bg-[#58973e] rounded transition-colors"
            >
              下载
            </a>
          </div>

          <div class="flex flex-wrap items-center gap-2 text-xs">
            <Transition name="toast">
              <span
                v-if="copied"
                class="text-[#477a32] font-medium"
              >{{ copied }}</span>
            </Transition>
            <button
              @click="copy(asset.url)"
              class="px-2.5 py-1 rounded border border-gray-200 text-gray-500 hover:text-gray-700 hover:border-gray-300 transition-colors font-mono"
            >
              复制链接
            </button>
            <button
              @click="copy(`wget ${asset.url}`)"
              class="px-2.5 py-1 rounded border border-gray-200 text-gray-500 hover:text-gray-700 hover:border-gray-300 transition-colors font-mono"
            >
              wget
            </button>
            <button
              @click="copy(`curl -LO ${asset.url}`)"
              class="px-2.5 py-1 rounded border border-gray-200 text-gray-500 hover:text-gray-700 hover:border-gray-300 transition-colors font-mono"
            >
              curl
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.25s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(4px);
}
</style>
