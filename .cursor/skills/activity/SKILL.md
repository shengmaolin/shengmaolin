---
name: activity
description: >-
  Maolin（盛茂林）GitHub 动态与个人页视觉约定：contribution snake、stats 卡片、主题色 slate/sky、页脚链接。
  在写 README「GitHub activity / GitHub 动态」、维护个人页装饰区块或统一视觉主题时使用。
---

# Maolin · GitHub 动态（Activity）

对应 README 区块：`GitHub activity` / `GitHub 动态`。父级索引见 [`maolin`](../maolin/SKILL.md)。

## 何时启用

- 撰写 / 同步双语 README 动态与页脚
- 调整 contribution snake、stats、capsule-render 等装饰
- 统一个人页视觉主题色或页脚链接

---

## 账号与资源

| 项 | 值 |
|:--|:--|
| GitHub 用户 | `shengmaolin` |
| Snake（light） | `https://raw.githubusercontent.com/shengmaolin/shengmaolin/output/github-contribution-grid-snake.svg` |
| Snake（dark） | `https://raw.githubusercontent.com/shengmaolin/shengmaolin/output/github-contribution-grid-snake-dark.svg` |
| Stats API | `https://github-stats-extended.vercel.app/api?username=shengmaolin&...` |
| Top langs | `https://github-stats-extended.vercel.app/api/top-langs/?username=shengmaolin&layout=compact&...` |
| Workflow | `.github/workflows/snake.yml`（贡献蛇图生成） |

Stats 常用参数：`theme=tokyonight` · `hide_border=true` · `bg_color=0f172a`

---

## 视觉约定

| 项 | 值 |
|:--|:--|
| 主题色 | slate `0f172a` / `1e293b` + sky `38bdf8` |
| Header | capsule-render waving，文案 Maolin + 定位副文案 |
| Typing | readme-typing-svg，Fira Code，色 `#38BDF8`；两行：① 前端工程 × AI Native / Frontend engineering × AI Native ② 用 AI 加速研发、测试与排障 / AI-accelerated build, test, and debug |
| Footer disclaimer | EN: Projects shared as-is… / ZH: 项目按现状提供… |
| 页脚链接 | GitHub · Email · Repositories（中文「仓库」） |

联系方式见 [`maolin/reference.md`](../maolin/reference.md)。人设文案见 [`about`](../about/SKILL.md)。

---

## README 写法

| 项 | 约定 |
|:--|:--|
| EN 标题 | `## 📈 GitHub activity` |
| ZH 标题 | `## 📈 GitHub 动态` |
| 内容 | 居中 stats + top-langs；勿编造贡献数据 |
| 蛇图 | 放在 About 之前的 header 区（与现 README 一致）；用 `<picture>` 适配 dark/light |
