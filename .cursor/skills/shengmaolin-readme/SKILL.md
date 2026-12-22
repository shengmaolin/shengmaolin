---
name: shengmaolin-readme
description: >-
  Maolin（盛茂林）双语 README / 个人页全流程：About、Projects、Latest writing、Strengths、Tech stack、
  GitHub activity、工作经历；按模块起草并语义对齐 EN/ZH。
  在写或同步 README、自我介绍、简历事实、项目卡片、技术栈、动态装饰，
  或按「Maolin 标准」交付 / 审查时使用。
---

# Maolin · README 全流程

工作三条铁律：

1. **业务清楚** — 业务意图与规则可读，用户真的用得上。
2. **架构诚实** — 边界清晰，不过度抽象。
3. **别人能维护** — 命名、结构、文档以协作者能接手为准。

Motto：`I can, I can, I can`。区块正文按模块文件维护，勿在本文件重复长表。

联系与双语区块对照见 [references/reference.md](references/reference.md)。

## 操作清单

```
- [ ] 确认改哪些模块（不明则问用户）
- [ ] 打开 references/index.md，选用对应模块文件
- [ ] 按模块事实与写法更新 EN / ZH（语义对齐）
- [ ] 经历 / 项目明细只改 references 下 *-detail.md，再同步对外文案
- [ ] 自检：不编造经历 / star / 贡献数据；双语标题与区块位置正确
```

## 1. 确认模块

先选一类或多类（不确定就问）：

| 模块 | 典型用途 | 文件 |
|------|----------|------|
| About | 人设、定位、motto、howIWork | [about.md](references/about.md) |
| Projects | 公开仓库卡片、分类与 badge | [projects.md](references/projects.md) |
| Writing | 最近文章列表、同步约定 | [writing.md](references/writing.md) |
| Strengths | 个人优势、质量门槛 | [strengths.md](references/strengths.md) |
| Stack | 技术栈偏好、选型 | [stack.md](references/stack.md) |
| Activity | 动态、蛇图、stats、页脚视觉 | [activity.md](references/activity.md) |
| Experience | 工作经历、简历事实 | [experience.md](references/experience.md) |

整页大改或「按 Maolin 标准」审查：先完成本清单原则，再按段打开对应模块文件。

## 2. 起草 / 同步

打开 [references/index.md](references/index.md)，选用对应模块并遵循。

约定：

- 中文优先（注解、沟通）；对外英文 README 保持双语语义对齐
- 区块事实以对应模块文件（及明细 md）为准，不跨模块混用
- 公开项目用 Projects；任职交付用 Experience，勿混表
- 改事实时先改模块 / 明细，再同步 `README.md` 与 `README.zh-CN.md`

## 3. 交付检查

```
- [ ] 业务意图清楚，无明显信息噪音
- [ ] 模块边界诚实：职责单一，依赖方向正确
- [ ] 命名与结构便于他人阅读与修改
- [ ] TypeScript / JS 类型与错误路径有基本保障（写代码时）
- [ ] 性能与体积有意识（门槛见 Strengths）
- [ ] 需要时补充可维护文档（接口、架构、规范）
```

## 禁止

- 跳过模块判断直接套错文件
- 编造职级、业绩、star、贡献数据或未列出的技术栈
- 把任职项目写进 Projects，或把公开仓库事实写进 Experience
- 只改 EN 或只改 ZH（双语区块须语义对齐）
- 经历缺字段时补故事（不知道就说不知道）

## 示例

**用户**：同步 README 的技术栈和项目卡片。  
**Agent**：选用 Stack + Projects → 按各自写法更新 EN/ZH。

**用户**：按我的标准审这个微前端 PR。  
**Agent**：用本文件原则 + Strengths / Stack → 对照 Qiankun 与性能门槛给建议。
