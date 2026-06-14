import { ref, type Ref } from 'vue'
import type { Release, HMCLData } from '../types'

interface UseHMCLStatus {
  releases: Ref<Release[]>
  loading: Ref<boolean>
  error: Ref<string | null>
  retry: () => void
}

const API_URL = 'https://miawa.cn/api/status'

export function useHMCLStatus(): UseHMCLStatus {
  const releases = ref<Release[]>([])
  const loading = ref(true)
  const error = ref<string | null>(null)

  async function fetchData() {
    loading.value = true
    error.value = null
    try {
      const res = await fetch(API_URL)
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`)
      }
      const data: HMCLData = await res.json()
      if (!data.hmcl || data.hmcl.length === 0) {
        throw new Error('暂无版本数据')
      }
      releases.value = data.hmcl
    } catch (e) {
      error.value = e instanceof Error ? e.message : '请求失败'
    } finally {
      loading.value = false
    }
  }

  function retry() {
    fetchData()
  }

  fetchData()

  return { releases, loading, error, retry }
}
