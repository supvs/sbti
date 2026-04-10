<template>
  <div class="shell">
    <!-- Topbar -->
    <nav class="topbar-nav">
      <span class="logo-text" @click="quiz.page.value = 'home'">SBTI.XXX</span>
      <div class="theme-switcher">
        <button
          v-for="t in theme.themes"
          :key="t.id"
          class="theme-dot"
          :class="{ active: theme.current.value === t.id }"
          :style="{ background: t.color }"
          :title="t.name"
          @click="theme.setTheme(t.id)"
        />
      </div>
    </nav>

    <!-- Pages -->
    <Transition name="fade" mode="out-in">
      <HomePage v-if="quiz.page.value === 'home'" @start="quiz.startQuiz()" />
      <QuizPage
        v-else-if="quiz.page.value === 'quiz'"
        :currentQ="quiz.currentQ.value"
        :currentIdx="quiz.currentIdx.value"
        :totalQ="quiz.totalQ.value"
        :progress="quiz.progress.value"
        :currentAnswer="quiz.currentAnswer.value"
        :optionLocked="quiz.optionLocked.value"
        :isLast="quiz.isLast.value"
        @select="quiz.selectOption"
        @next="quiz.nextQuestion"
        @prev="quiz.prevQuestion"
      />
      <ResultPage
        v-else-if="quiz.page.value === 'result' && quiz.result.value"
        :result="quiz.result.value"
        @share="handleShare"
        @retry="quiz.startQuiz()"
      />
    </Transition>

    <!-- Toast -->
    <Transition name="toast">
      <div v-if="toastVisible" class="toast">{{ toastMsg }}</div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useQuizStore } from './stores/quiz'
import { useThemeStore } from './stores/theme'
import HomePage from './components/HomePage.vue'
import QuizPage from './components/QuizPage.vue'
import ResultPage from './components/ResultPage.vue'

const quiz = useQuizStore()
const theme = useThemeStore()

const toastMsg = ref('')
const toastVisible = ref(false)
let toastTimer = null

function showToast(msg) {
  toastMsg.value = msg
  toastVisible.value = true
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toastVisible.value = false }, 2000)
}

async function handleShare() {
  try {
    const url = await quiz.shareResult()
    showToast('链接已复制！')
  } catch {
    const url = quiz.getShareUrl()
    window.prompt('复制链接分享给朋友：', url)
  }
}

onMounted(() => {
  theme.init()
  quiz.loadFromUrl()
})
</script>
