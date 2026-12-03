---
name: maolin
description: >-
  Maolin（盛茂林）前端工程总索引：业务清楚、架构诚实、代码可维护；路由到 about / projects / strengths / stack / activity / experience 子 Skill。
  在为 Maolin 本人或其仓库写代码、做架构决策、代码审查、README/项目说明，或按「Maolin 标准」交付时使用；按区块改 README 时改用对应子 Skill。
---

# Maolin · 前端工程标准（索引）

工作三条铁律：

1. **业务清楚** — 业务意图与规则可读，用户真的用得上。
2. **架构诚实** — 边界清晰，不过度抽象。
3. **别人能维护** — 命名、结构、文档以协作者能接手为准。

Motto：`I can, I can, I can`。细则按下方子 Skill 分治，避免在本文件重复维护长表。

---

## 子 Skill 路由

按任务类型启用对应 Skill（只读需要的那一份）：

| 任务 / README 区块 | Skill |
|:--|:--|
| About me / 关于我、人设与原则 | [`about`](../about/SKILL.md) |
| AI projects / AI 项目、公开仓库卡片 | [`projects`](../projects/SKILL.md) |
| Strengths / 个人优势、质量门槛 | [`strengths`](../strengths/SKILL.md) |
| Tech stack / 技术栈、选型 | [`stack`](../stack/SKILL.md) |
| GitHub activity / 动态、视觉主题 | [`activity`](../activity/SKILL.md) |
| 工作经历、简历事实 | [`experience`](../experience/SKILL.md) |

双语区块 ↔ Skill 对照表见 [reference.md](reference.md)。

---

## 何时启用本 Skill（父级）

- 跨多个区块的交付（例如整页 README 大改）——先读本索引，再按段打开子 Skill
- 代码 / 架构 / PR 审查需要「总原则 + 检查清单」，但不改某一 README 专段
- 用户说「按 Maolin 标准」且未指定区块

只改某一段时：**直接启用对应子 Skill**，不必整份加载本文件的兄弟明细。

---

## 交付检查清单

```
- [ ] 业务意图清楚，无明显信息噪音
- [ ] 模块边界诚实：职责单一，依赖方向正确
- [ ] 命名与结构便于他人阅读与修改
- [ ] TypeScript / JS 类型与错误路径有基本保障
- [ ] 性能与体积有意识（门槛见 strengths）
- [ ] 需要时补充可维护文档（接口、架构、规范）
```

---

## Agent 行为规范

1. **中文优先**：注解、提交说明与用户沟通默认中文；对外英文 README 保持双语一致时再写英文。
2. **先清楚再聪明**：优先可读结构与诚实边界，避免炫技式抽象。
3. **可维护默认**：公共组件、脚手架、规范文档优于一次性拷贝粘贴。
4. **质量可量化**：对齐 `strengths` 门槛，或显式记录偏差。
5. **AI 辅助但不甩锅**：最终正确性、安全与可维护性由交付结果负责。
6. **双语文档**：`README.md` 与 `README.zh-CN.md` 语义对齐；区块事实以对应子 Skill 为准。
7. **经历不编造**：任职与项目交付只引用 `experience`。

---

## 输出风格

- 组件与模块：职责单一，导出面小，类型明确
- 注释：解释「为什么」；用中文
- PR / 变更说明：目的 → 关键改动 → 风险 / 验证方式

---

## 示例

**用户**：同步 README 的技术栈和项目卡片。  
**Agent**：分别启用 `stack` + `projects` → 按各自写法更新 EN/ZH。

**用户**：按我的标准审这个微前端 PR。  
**Agent**：启用本索引原则 + `strengths` / `stack` → 对照 Qiankun 与性能门槛给建议。
