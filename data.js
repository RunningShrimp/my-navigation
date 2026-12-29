// 由 sites.json 生成。修改目录后运行 node generate.mjs。
const SITES = [
  {
    "category": "前端",
    "name": "big-front-knowledge",
    "title": "大前端知识地图",
    "desc": "按主题查漏补缺，做完自测后回看错题。",
    "topics": [
      "frontend",
      "github-pages",
      "interactive-learning",
      "self-assessment"
    ],
    "pagesUrl": "https://runningshrimp.github.io/big-front-knowledge/",
    "repoUrl": "https://github.com/RunningShrimp/big-front-knowledge"
  },
  {
    "category": "前端",
    "name": "felearn",
    "title": "前端学习地图",
    "desc": "沿八个阶段逐步练习，用间隔复习巩固前端基础。",
    "topics": [
      "frontend",
      "github-pages",
      "interactive-learning",
      "javascript"
    ],
    "pagesUrl": "https://runningshrimp.github.io/felearn/",
    "repoUrl": "https://github.com/RunningShrimp/felearn"
  },
  {
    "category": "后端与架构",
    "name": "backend_knowledge",
    "title": "后端知识地图",
    "desc": "分领域查阅后端知识，做例题并即时核对答案。",
    "topics": [
      "backend",
      "github-pages",
      "interactive-learning"
    ],
    "pagesUrl": "https://runningshrimp.github.io/backend_knowledge/",
    "repoUrl": "https://github.com/RunningShrimp/backend_knowledge"
  },
  {
    "category": "后端与架构",
    "name": "architect-exam-learning",
    "title": "系统架构设计师备考",
    "desc": "结合知识图谱、音频讲解和复习页准备架构师考试。",
    "topics": [
      "exam-preparation",
      "github-pages",
      "software-architecture"
    ],
    "pagesUrl": "https://runningshrimp.github.io/architect-exam-learning/",
    "repoUrl": "https://github.com/RunningShrimp/architect-exam-learning"
  },
  {
    "category": "移动开发",
    "name": "ios-learning-road",
    "title": "iOS 开发成长之路",
    "desc": "从语言基础、进阶开发到应用架构，分阶段学习 iOS。",
    "topics": [
      "github-pages",
      "interactive-learning",
      "ios",
      "mobile-development"
    ],
    "pagesUrl": "https://runningshrimp.github.io/ios-learning-road/",
    "repoUrl": "https://github.com/RunningShrimp/ios-learning-road"
  },
  {
    "category": "移动开发",
    "name": "android-interactive-learning",
    "title": "Android 开发知识地图",
    "desc": "按知识领域学习 Android，完成判题后安排复习。",
    "topics": [
      "android",
      "github-pages",
      "interactive-learning"
    ],
    "pagesUrl": "https://runningshrimp.github.io/android-interactive-learning/",
    "repoUrl": "https://github.com/RunningShrimp/android-interactive-learning"
  },
  {
    "category": "AI 与大模型",
    "name": "llm-interview-map",
    "title": "AI Agent 与 AI 工程化",
    "desc": "通过七关练习，从基础概念走向智能体应用与综合项目。",
    "topics": [
      "ai-agents",
      "github-pages",
      "interactive-learning",
      "llm"
    ],
    "pagesUrl": "https://runningshrimp.github.io/llm-interview-map/",
    "repoUrl": "https://github.com/RunningShrimp/llm-interview-map"
  },
  {
    "category": "AI 与大模型",
    "name": "llm-interview-learning-site",
    "title": "大模型算法岗备考",
    "desc": "从基础概念入手，用交互练习准备大模型算法面试。",
    "topics": [
      "github-pages",
      "interview-preparation",
      "llm",
      "machine-learning"
    ],
    "pagesUrl": "https://runningshrimp.github.io/llm-interview-learning-site/",
    "repoUrl": "https://github.com/RunningShrimp/llm-interview-learning-site"
  },
  {
    "category": "AI 与大模型",
    "name": "llm-interview-notes",
    "title": "AI 应用工程师面试笔记",
    "desc": "面向后端转型者，复盘 LLM 应用、系统设计和工程实践。",
    "topics": [
      "github-pages",
      "interview-preparation",
      "llm",
      "system-design"
    ],
    "pagesUrl": "https://runningshrimp.github.io/llm-interview-notes/",
    "repoUrl": "https://github.com/RunningShrimp/llm-interview-notes"
  },
  {
    "category": "经济与决策",
    "name": "economics-learning-site",
    "title": "经济学自学站",
    "desc": "按知识地图自学经济学，逐个理解概念之间的关系。",
    "topics": [
      "economics",
      "github-pages",
      "interactive-learning"
    ],
    "pagesUrl": "https://runningshrimp.github.io/economics-learning-site/",
    "repoUrl": "https://github.com/RunningShrimp/economics-learning-site"
  },
  {
    "category": "经济与决策",
    "name": "finance-panorama",
    "title": "金融学全景",
    "desc": "用思维导图梳理金融学知识，再按模块练习。",
    "topics": [
      "finance",
      "github-pages",
      "interactive-learning"
    ],
    "pagesUrl": "https://runningshrimp.github.io/finance-panorama/",
    "repoUrl": "https://github.com/RunningShrimp/finance-panorama"
  },
  {
    "category": "经济与决策",
    "name": "game-theory-interactive",
    "title": "博弈论",
    "desc": "通过交互动画与例题理解策略选择和博弈结果。",
    "topics": [
      "game-theory",
      "github-pages",
      "interactive-learning"
    ],
    "pagesUrl": "https://runningshrimp.github.io/game-theory-interactive/",
    "repoUrl": "https://github.com/RunningShrimp/game-theory-interactive"
  },
  {
    "category": "心理与系统思维",
    "name": "psychology-knowledge",
    "title": "心理学知识地图",
    "desc": "结合时间线浏览心理学概念与发展脉络。",
    "topics": [
      "github-pages",
      "interactive-learning",
      "psychology"
    ],
    "pagesUrl": "https://runningshrimp.github.io/psychology-knowledge/",
    "repoUrl": "https://github.com/RunningShrimp/psychology-knowledge"
  },
  {
    "category": "心理与系统思维",
    "name": "systems-theory-site",
    "title": "系统论",
    "desc": "从系统思维入门，沿知识地图理解复杂系统。",
    "topics": [
      "complexity",
      "github-pages",
      "interactive-learning",
      "systems-thinking"
    ],
    "pagesUrl": "https://runningshrimp.github.io/systems-theory-site/",
    "repoUrl": "https://github.com/RunningShrimp/systems-theory-site"
  }
];
const CATEGORIES = ["前端","后端与架构","移动开发","AI 与大模型","经济与决策","心理与系统思维"];
const META = {"owner":"RunningShrimp","total":14,"categoryCount":6};
