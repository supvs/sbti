<template>
  <div class="quiz-wrap">
    <div class="quiz-progress-bar">
      <div class="quiz-progress-fill" :style="{ width: progress + '%' }"></div>
    </div>
    <div class="quiz-step-label">{{ currentIdx + 1 }} / {{ totalQ }}</div>

    <Transition name="slide" mode="out-in">
      <div :key="currentQ?.id" class="quiz-question-wrap">
        <div class="quiz-question">{{ currentQ?.text }}</div>

        <div class="quiz-options" :style="{ pointerEvents: optionLocked ? 'none' : 'auto' }">
          <button
            v-for="opt in currentQ?.options"
            :key="opt.value"
            class="quiz-option"
            :class="{ selected: currentAnswer === opt.value }"
            @click.prevent="selectOption(opt.value)"
          >{{ opt.label }}</button>
        </div>

        <div class="quiz-nav">
          <button v-if="currentIdx > 0" class="quiz-btn quiz-btn-back" @click="prevQuestion">← 上一题</button>
          <button
            class="quiz-btn quiz-btn-next"
            :disabled="currentAnswer == null"
            @click="nextQuestion"
          >{{ isLast ? '点击交卷 →' : '下一题 →' }}</button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
const props = defineProps({
  currentQ: Object,
  currentIdx: Number,
  totalQ: Number,
  progress: Number,
  currentAnswer: [Number, null],
  optionLocked: Boolean,
  isLast: Boolean,
})

const emit = defineEmits(['select', 'next', 'prev'])

function selectOption(v) { emit('select', v) }
function nextQuestion() { emit('next') }
function prevQuestion() { emit('prev') }
</script>
