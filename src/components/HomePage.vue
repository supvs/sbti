<template>
  <div class="home">
    <div class="home-hero">
      <div class="home-eyebrow">✦ SBTI 人格测试</div>
      <h1 class="home-title">MBTI已经过时，<br/>SBTI来了。</h1>
      <p class="home-sub">31道题，15个维度，27种人格。<br/>找到属于你的那个精准人格画像。</p>
      <button class="home-start-btn" @click="$emit('start')">开始测试</button>
    </div>

    <div class="home-features">
      <div class="feature-card">
        <div class="feature-icon">
          <svg viewBox="0 0 48 48" fill="none">
            <polygon points="24,4 44,16 44,32 24,44 4,32 4,16" stroke="var(--accent)" stroke-width="2" fill="var(--accent-dim)"/>
            <polygon points="24,11 37,18.5 37,29.5 24,37 11,29.5 11,18.5" stroke="var(--accent)" stroke-width="1.5" fill="none" opacity="0.5"/>
            <polygon points="24,18 30,21.5 30,26.5 24,30 18,26.5 18,21.5" stroke="var(--accent)" stroke-width="1.5" fill="var(--accent)" opacity="0.3"/>
            <line x1="24" y1="4" x2="24" y2="44" stroke="var(--accent)" stroke-width="1" opacity="0.3"/>
            <line x1="4" y1="16" x2="44" y2="32" stroke="var(--accent)" stroke-width="1" opacity="0.3"/>
            <line x1="44" y1="16" x2="4" y2="32" stroke="var(--accent)" stroke-width="1" opacity="0.3"/>
            <circle cx="24" cy="24" r="3" fill="var(--accent)"/>
          </svg>
        </div>
        <div class="feature-title">15 维度分析</div>
        <div class="feature-desc">自我 · 情感 · 态度 · 行动 · 社交</div>
      </div>
      <div class="feature-card">
        <div class="feature-icon">
          <svg viewBox="0 0 48 48" fill="none">
            <circle cx="10" cy="10" r="4" fill="var(--accent)" opacity="0.9"/>
            <circle cx="24" cy="10" r="4" fill="var(--accent)" opacity="0.6"/>
            <circle cx="38" cy="10" r="4" fill="var(--accent)" opacity="0.4"/>
            <circle cx="10" cy="24" r="4" fill="var(--accent)" opacity="0.7"/>
            <circle cx="24" cy="24" r="5" fill="var(--accent)"/>
            <circle cx="38" cy="24" r="4" fill="var(--accent)" opacity="0.5"/>
            <circle cx="10" cy="38" r="4" fill="var(--accent)" opacity="0.4"/>
            <circle cx="24" cy="38" r="4" fill="var(--accent)" opacity="0.6"/>
            <circle cx="38" cy="38" r="4" fill="var(--accent)" opacity="0.8"/>
            <circle cx="24" cy="24" r="9" stroke="var(--accent)" stroke-width="1.5" fill="none" stroke-dasharray="3 2"/>
          </svg>
        </div>
        <div class="feature-title">27 种人格</div>
        <div class="feature-desc">包含隐藏人格和彩蛋</div>
      </div>
      <div class="feature-card">
        <div class="feature-icon">
          <svg viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="5" fill="var(--accent)"/>
            <path d="M24 19 C24 19 14 10 8 14" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.4"/>
            <path d="M24 19 C24 19 34 10 40 14" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.4"/>
            <path d="M24 29 L18 42" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M24 29 L30 42" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M16 42 L32 42" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="24" cy="24" r="11" stroke="var(--accent)" stroke-width="1.5" fill="none" opacity="0.25"/>
            <circle cx="24" cy="24" r="17" stroke="var(--accent)" stroke-width="1" fill="none" opacity="0.15"/>
          </svg>
        </div>
        <div class="feature-title">一键分享</div>
        <div class="feature-desc">生成专属结果链接</div>
      </div>
    </div>

    <div class="home-gallery">
      <div class="home-gallery-label">27 种人格一览</div>
      <div class="personality-grid">
        <div v-for="code in ALL_PERSONALITIES" :key="code" class="personality-item">
          <img :src="imgPath(code)" :alt="code" loading="lazy"/>
          <div class="personality-item-label">{{ code }}</div>
        </div>
      </div>
    </div>

    <div class="home-footer">sbti.XXX · 仅供娱乐</div>
  </div>
</template>

<script setup>
import { ALL_PERSONALITIES } from '../data/index'

defineEmits(['start'])

function imgPath(code) {
  const map = {
    'WOC!': 'WOC', 'Dior-s': 'Dior-s', 'JOKE-R': 'JOKE-R',
  }
  const name = map[code] || code
  const ext = ['Dior-s', 'JOKE-R'].includes(code) ? 'jpg' : 'png'
  return `image/${name}.${ext}`
}
</script>
