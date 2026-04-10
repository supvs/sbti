import { ref, computed, nextTick } from 'vue'
import { QUESTIONS, DRINK_GATE, DRINK_TRIGGER } from '../data/questions'
import { TYPES, PATTERNS } from '../data/types'
import { DIM_KEYS } from '../data/index'

// ── 计算逻辑 ──
function scoreToLevel(score) {
  if (score <= 3) return 'L'
  if (score === 4) return 'M'
  return 'H'
}

function levelToNum(l) {
  return { L: 1, M: 2, H: 3 }[l] ?? 2
}

function calcResult(answers) {
  const rawScores = {}
  DIM_KEYS.forEach(k => rawScores[k] = 0)
  QUESTIONS.forEach(q => {
    if (answers[q.id] != null) rawScores[q.dim] += Number(answers[q.id])
  })

  const levels = {}
  DIM_KEYS.forEach(k => { levels[k] = scoreToLevel(rawScores[k]) })

  const userNums = DIM_KEYS.map(k => levelToNum(levels[k]))
  const ranked = PATTERNS.map(p => {
    const pNums = p.pattern.replace(/-/g, '').split('').map(levelToNum)
    let distance = 0, exact = 0
    for (let i = 0; i < pNums.length; i++) {
      const diff = Math.abs(userNums[i] - pNums[i])
      distance += diff
      if (diff === 0) exact++
    }
    const similarity = Math.max(0, Math.round((1 - distance / 30) * 100))
    return { code: p.code, distance, exact, similarity }
  }).sort((a, b) =>
    a.distance !== b.distance ? a.distance - b.distance :
    b.exact !== a.exact ? b.exact - a.exact :
    b.similarity - a.similarity
  )

  const best = ranked[0]
  const drunkTriggered = answers['drink_gate_q2'] === 2

  let finalType = TYPES[best.code]
  let modeLabel = '你的主类型'
  let badge = `匹配度 ${best.similarity}% · 精准命中 ${best.exact}/15 维`
  let sub = '维度命中度较高，当前结果可视为你的第一人格画像。'

  if (drunkTriggered) {
    finalType = TYPES.DRUNK
    modeLabel = '隐藏人格已激活'
    badge = '匹配度 100% · 酒精异常因子已接管'
    sub = '乙醇亲和性过强，系统已直接跳过常规人格审判。'
  } else if (best.similarity < 60) {
    finalType = TYPES.HHHH
    modeLabel = '系统强制兜底'
    badge = `标准人格库最高匹配仅 ${best.similarity}%`
    sub = '标准人格库对你的脑回路集体罢工了，于是系统把你强制分配给了 HHHH。'
  }

  return { rawScores, levels, ranked, finalType, modeLabel, badge, sub, drunkTriggered }
}

function shuffleQuestions() {
  const copy = QUESTIONS.map(q => ({ ...q, options: [...q.options] }))
  const groups = {}
  copy.forEach(q => {
    if (!groups[q.dim]) groups[q.dim] = []
    groups[q.dim].push(q)
  })
  Object.values(groups).forEach(group => {
    group.forEach(q => {
      for (let i = q.options.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [q.options[i], q.options[j]] = [q.options[j], q.options[i]]
      }
    })
  })
  const dimOrder = Object.keys(groups)
  for (let i = dimOrder.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [dimOrder[i], dimOrder[j]] = [dimOrder[j], dimOrder[i]]
  }
  return dimOrder.flatMap(dim => groups[dim])
}

// ── Store ──
export function useQuizStore() {
  const page = ref('home')
  const answers = ref({})
  const queue = ref([])
  const currentIdx = ref(0)
  const drinkGateShown = ref(false)
  const drinkGateTriggered = ref(false)
  const result = ref(null)
  const optionLocked = ref(false)
  let jumpTime = 0

  const currentQ = computed(() => queue.value[currentIdx.value])
  const totalQ = computed(() => queue.value.length)
  const progress = computed(() => Math.round((currentIdx.value / totalQ.value) * 100))
  const currentAnswer = computed(() => answers.value[currentQ.value?.id])
  const isLast = computed(() => currentIdx.value === totalQ.value - 1)

  function startQuiz() {
    answers.value = {}
    currentIdx.value = 0
    drinkGateShown.value = false
    drinkGateTriggered.value = false
    result.value = null
    queue.value = shuffleQuestions()
    page.value = 'quiz'
  }

  function selectOption(value) {
    if (optionLocked.value) return
    if (Date.now() - jumpTime < 400) return
    const qid = currentQ.value.id
    answers.value = { ...answers.value, [qid]: value }

    if (currentQ.value.kind === 'drink_gate' && value === 3) {
      drinkGateTriggered.value = true
      const nextIdx = currentIdx.value + 1
      if (!queue.value.some(q => q.id === 'drink_gate_q2')) {
        const newQueue = [...queue.value]
        newQueue.splice(nextIdx, 0, DRINK_TRIGGER)
        queue.value = newQueue
      }
    }

    if (!isLast.value) {
      optionLocked.value = true
      setTimeout(() => {
        nextQuestion()
        jumpTime = Date.now()
        nextTick(() => {
          setTimeout(() => { optionLocked.value = false }, 100)
        })
      }, 280)
    }
  }

  function nextQuestion() {
    if (currentAnswer.value == null) return

    if (!drinkGateShown.value && currentIdx.value === 14) {
      drinkGateShown.value = true
      if (!queue.value.some(q => q.id === 'drink_gate_q1')) {
        const newQueue = [...queue.value]
        newQueue.splice(currentIdx.value + 1, 0, DRINK_GATE)
        queue.value = newQueue
      }
    }

    if (currentIdx.value < totalQ.value - 1) {
      currentIdx.value++
    } else {
      result.value = calcResult(answers.value)
      page.value = 'result'
    }
  }

  function prevQuestion() {
    if (currentIdx.value > 0) currentIdx.value--
  }

  function getShareUrl() {
    if (!result.value) return ''
    const r = result.value
    const params = new URLSearchParams({
      t: r.finalType.code,
      d: DIM_KEYS.map(k => String(r.rawScores[k] || 0)).join(','),
      dr: r.drunkTriggered ? '1' : '0',
    })
    return `https://sbti.xxx/?${params}`
  }

  function shareResult() {
    const url = getShareUrl()
    if (!url) return Promise.reject()

    // 优先用 clipboard API，微信等环境降级用 execCommand
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(url)
    }
    // 降级方案
    const ta = document.createElement('textarea')
    ta.value = url
    ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0'
    document.body.appendChild(ta)
    ta.focus()
    ta.select()
    try {
      document.execCommand('copy')
      document.body.removeChild(ta)
      return Promise.resolve()
    } catch {
      document.body.removeChild(ta)
      return Promise.reject()
    }
  }

  function loadFromUrl() {
    const sp = new URLSearchParams(location.search)
    const t = sp.get('t')
    const d = sp.get('d')
    if (!t || !d) return false
    const scores = d.split(',')
    if (scores.length !== 15) return false
    const rawScores = {}
    DIM_KEYS.forEach((k, i) => { rawScores[k] = parseInt(scores[i]) || 0 })
    const levels = {}
    DIM_KEYS.forEach(k => { levels[k] = scoreToLevel(rawScores[k]) })
    const drunkTriggered = sp.get('dr') === '1'
    const finalType = TYPES[t] || TYPES.HHHH
    let modeLabel = '你的主类型', badge = '已完成测试'
    let sub = '维度命中度较高，当前结果可视为你的第一人格画像。'
    if (drunkTriggered) {
      modeLabel = '隐藏人格已激活'
      badge = '匹配度 100% · 酒精异常因子已接管'
      sub = '乙醇亲和性过强，系统已直接跳过常规人格审判。'
    } else if (t === 'HHHH') {
      modeLabel = '系统强制兜底'
      sub = '标准人格库对你的脑回路集体罢工了，于是系统把你强制分配给了 HHHH。'
    }
    result.value = { rawScores, levels, finalType, modeLabel, badge, sub, drunkTriggered }
    page.value = 'result'
    return true
  }

  return {
    page, answers, queue, currentIdx, currentQ, totalQ, progress,
    currentAnswer, isLast, result, optionLocked,
    startQuiz, selectOption, nextQuestion, prevQuestion, shareResult, getShareUrl, loadFromUrl,
  }
}
