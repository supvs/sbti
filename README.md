# SBTI 人格测试

> MBTI 已经过时，SBTI 来了。

🔗 演示网站：<a href="https://sbti.XXX" target="_blank"><strong>SBTI.XXX</strong></a>

---

## 简介

SBTI 是一套比 MBTI 更细致的人格测试体系。31 道题，15 个维度，27 种人格类型，包含隐藏彩蛋题。答完即可生成你的专属人格画像，支持一键分享结果链接。

## 特性

- 🎯 **15 个维度** — 自我 · 情感 · 态度 · 行动驱力 · 社交，全面覆盖
- 🎭 **27 种人格** — 含隐藏人格与彩蛋，每次题目顺序随机
- 🎨 **5 套主题** — 暗黑霓虹 / 白蓝 / 浅色纸张 / 白紫 / 白橙，主题偏好本地持久化
- 📱 **移动端优化** — 选完自动跳题，禁止页面缩放
- 🔗 **结果分享** — 生成带参数的专属链接，可直接跳转结果页，兼容微信内置浏览器
- ⚡ **Vite 构建** — Vue 3 + Vite，开发体验流畅，构建产物纯静态

## 技术栈

| 技术 | 版本 |
|------|------|
| Vue | 3.5 |
| Vite | 8.0 |
| Pinia（手写轻量版） | — |

无 UI 框架，无额外依赖，样式全部手写。

## 目录结构

```
├── index.html              # 入口 HTML + SEO meta
├── vite.config.js
├── package.json
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   ├── fonts/              # 字体文件
│   └── image/              # 27 种人格配图
└── src/
    ├── main.js             # 挂载入口
    ├── App.vue             # 根组件，页面路由 + 分享逻辑
    ├── style.css           # 全局样式 + 主题变量
    ├── components/
    │   ├── HomePage.vue    # 首页
    │   ├── QuizPage.vue    # 答题页
    │   └── ResultPage.vue  # 结果页
    ├── stores/
    │   ├── quiz.js         # 答题状态、计算逻辑、分享、URL 加载
    │   └── theme.js        # 主题切换与持久化
    └── data/
        ├── questions.js    # 31 道题目数据（含隐藏题）
        ├── types.js        # 27 种人格类型定义
        └── index.js        # 维度常量
```

## 本地开发

```bash
npm install
npm run dev
```

## 构建部署

```bash
npm run build   # 产物输出到 dist/
npm run preview # 本地预览构建结果
```

构建产物为纯静态文件，直接部署到任意静态托管（Vercel / Netlify / 对象存储）即可。

## 人格维度说明

| 模型 | 维度 |
|------|------|
| 自我模型 | S1 自尊自信 · S2 自我清晰度 · S3 核心价值 |
| 情感模型 | E1 依恋安全感 · E2 情感投入度 · E3 边界与依赖 |
| 态度模型 | A1 世界观倾向 · A2 规则与灵活度 · A3 人生意义感 |
| 行动驱力模型 | Ac1 动机导向 · Ac2 决策风格 · Ac3 执行模式 |
| 社交模型 | So1 社交主动性 · So2 人际边界感 · So3 表达与真实度 |

## License

MIT
