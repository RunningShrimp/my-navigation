# 交互式学习站导航

[打开学习导航](https://runningshrimp.github.io/my-navigation/) · [按学科查看目录](llms.txt)

按前端、后端与架构、移动开发、AI 与大模型、经济与决策、心理与系统思维浏览。搜索支持标题、简介、分类、仓库名和技术标签，例如 `Android`、`博弈`、`llm`。

## 更新课程

1. 在 [sites.json](sites.json) 里修改课程条目。仓库名决定 Pages 路径，分类按首次出现顺序排列。
2. 在仓库根目录运行 `node generate.mjs`，同步生成网页目录 `data.js` 和文本目录 `llms.txt`。
3. 运行 `node generate.mjs --check` 验证两个文件与数据源一致。用 `python3 -m http.server 8000` 本地预览，核对搜索和站点链接。
4. 将数据源和生成文件一起提交到 `main`。GitHub Pages 从根目录发布，浏览页面无需安装依赖。

