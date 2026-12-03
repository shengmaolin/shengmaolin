---
name: about
description: >-
  Maolin（盛茂林）「关于我 / About me」人设与原则：上海、前端工程、微前端与跨端、组件体系、性能与质量；三条铁律与 motto。
  在写 README About、自我介绍、个人定位文案，或需要引用其工作原则时使用。
---

# Maolin · 关于我（About）

对应 README 区块：`About me` / `关于我`。父级索引见 [`maolin`](../maolin/SKILL.md)。

## 何时启用

- 撰写 / 同步双语 README 的 About 段
- 一句话定位、自我介绍开场、个人品牌文案
- 需要引用 motto 或 howIWork 原则时

---

## 人设对象

```typescript
const maolin = {
  location: "上海，中国",
  focus: ["前端工程", "微前端与跨端", "组件体系", "性能与质量"],
  stack: ["JavaScript", "TypeScript", "React", "Vue", "Angular", "Node.js"],
  motto: "I can, I can, I can",
  howIWork: () =>
    "把业务做清楚，把架构做诚实，写出别人也能维护的代码。",
};
```

**英文 howIWork：** Make the business clear, keep the architecture honest, and write things others can maintain.

**经验语境：** 13 年前端架构与团队管理经验，主导微前端重构、多端融合及组件库建设，以工程化与 AI 提效驱动交付。  
**英文：** 13 years in frontend architecture and team leadership — driving micro-frontend rewrites, multi-platform convergence, and component libraries, with engineering and AI accelerating delivery.

---

## 三条铁律

1. **业务清楚**：业务意图与规则可读，用户真的用得上。
2. **架构诚实**：边界清晰，不过度抽象。
3. **别人能维护**：命名、结构、文档以协作者能接手为准。

---

## README 写法

| 项 | 约定 |
|:--|:--|
| EN 标题 | `## 🧠 About me` |
| ZH 标题 | `## 🧠 关于我` |
| 主体 | 上方 TypeScript 对象代码块 + 一句经验语境 |
| 定位副文案 | Frontend engineering · Web architecture · AI Native / 前端工程 · Web 架构 · AI Native |

联系与仓库索引见 [`maolin/reference.md`](../maolin/reference.md)。技术偏好见 [`stack`](../stack/SKILL.md)；优势门槛见 [`strengths`](../strengths/SKILL.md)。
