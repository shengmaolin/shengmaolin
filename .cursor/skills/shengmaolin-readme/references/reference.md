# Maolin 参考资料

联系信息与 **README 双语区块 → 模块文件** 路由。区块正文不在此重复维护，一律以对应模块为准。

## 联系

- GitHub: https://github.com/shengmaolin
- Email: 532604872@qq.com
- Motto: I can, I can, I can
- 定位文案：Frontend engineering · Web architecture · AI Native（前端工程 · Web 架构 · AI Native）

## README 双语约定 ↔ 模块

| 区块 | EN (`README.md`) | ZH (`README.zh-CN.md`) | 文件 |
|:--|:--|:--|:--|
| About | About me | 关于我 | [about.md](about.md) |
| Projects | Projects | 项目 | [projects.md](projects.md) · [projects-detail.md](projects-detail.md) |
| Writing | Latest writing | 最新文章 | [writing.md](writing.md) |
| Strengths | Strengths | 个人优势 | [strengths.md](strengths.md) |
| Stack | Tech stack | 技术栈 | [stack.md](stack.md) |
| Activity | GitHub activity | GitHub 动态 | [activity.md](activity.md) |
| Experience | （可选） | 工作经历 | [experience.md](experience.md) · [experience-detail.md](experience-detail.md) |

父级流程与检查清单：[`../SKILL.md`](../SKILL.md)。模块索引：[index.md](index.md)。

## 维护约定

1. **单源**：改某一区块事实时，只改对应模块（及其明细 md），再同步 README。
2. **项目卡片**：公开仓库用 Projects；任职交付用 Experience，勿混表。
3. **视觉 / snake / stats**：只在 Activity 维护 URL 与主题色。
4. **PROJECTS 标记**：卡片区保留 `<!-- PROJECTS:START -->` … `<!-- PROJECTS:END -->` 以便同步。
5. **BLOGS 标记**：最新文章列表保留 `<!-- BLOGS:START -->` … `<!-- BLOGS:END -->`；条目以 blogs 索引为准，由 `scripts/sync-blogs.mjs` 写入。
