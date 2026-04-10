<template>
  <div class="result-wrap">
    <div class="result-header">
      <div class="result-mode-label">{{ result.modeLabel }}</div>
      <div class="result-type-code">{{ result.finalType.code }}</div>
      <div class="result-type-cn">{{ result.finalType.cn }}</div>
    </div>

    <div class="result-img-wrap">
      <img :src="imgPath(result.finalType.code)" :alt="result.finalType.code"/>
    </div>

    <div class="result-badge">{{ result.badge }}</div>
    <div class="result-intro">「{{ result.finalType.intro }}」</div>
    <p class="result-sub">{{ result.sub }}</p>
    <p class="result-desc">{{ result.finalType.desc }}</p>

    <div class="result-dims">
      <div class="result-dims-title">▸ 15 维度解析</div>
      <div class="dim-grid">
        <div v-for="key in DIM_KEYS" :key="key" class="dim-card">
          <div class="dim-card-code">{{ key }}</div>
          <span class="dim-card-level" :class="'dim-level-' + result.levels[key]">{{ result.levels[key] }}</span>
          <div class="dim-card-desc">{{ DIM_DESC[key][result.levels[key]] }}</div>
        </div>
      </div>
    </div>

    <div class="result-actions">
      <button class="result-btn result-btn-share" @click="$emit('share')">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-2px;margin-right:6px">
          <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
        </svg>{{ shareLabel }}
      </button>
      <button class="result-btn result-btn-retry" @click="$emit('retry')">重新测试</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { DIM_KEYS, DIM_DESC } from '../data/index'

const props = defineProps({ result: Object })
const emit = defineEmits(['share', 'retry'])

const shareLabel = ref('分享结果')

function imgPath(code) {
  const map = { 'WOC!': 'WOC', 'Dior-s': 'Dior-s', 'JOKE-R': 'JOKE-R' }
  const name = map[code] || code
  const ext = ['Dior-s', 'JOKE-R'].includes(code) ? 'jpg' : 'png'
  return `image/${name}.${ext}`
}
</script>
