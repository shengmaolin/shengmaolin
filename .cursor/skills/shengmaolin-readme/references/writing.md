# Writing / 最新文章

对应 README 区块：`Latest writing` / `最新文章`。

## 何时使用

- 个人主页展示博客最近文章
- 调整同步条数、标记区或「查看全部」链接
- 排查主页文章列表与 `blogs` 索引不一致

## 单源

| 项 | 值 |
|:--|:--|
| 写作仓 | https://github.com/shengmaolin/blogs |
| 索引文件 | `blogs` 根目录 `README.md` 的 `<ol>` |
| 索引规则 | 由 blogs 仓库 `blog-readme` Skill 维护：时间倒序、`YYYY-MM · 标题` |
| 同步脚本 | `scripts/sync-blogs.mjs` |
| Workflow | `.github/workflows/sync-blogs.yml` |

主页**只展示索引前 N 篇**（默认 5），不复制正文，不扫 `YYYY/MM/` 目录。

## README 写法

| 项 | 约定 |
|:--|:--|
| EN 标题 | `## ✍️ Latest writing` |
| ZH 标题 | `## ✍️ 最新文章` |
| 位置 | Projects 之后、Strengths 之前 |
| 列表 | `<!-- BLOGS:START -->` … `<!-- BLOGS:END -->` 内为 Markdown 无序列表 |
| 条目 | 标题沿用博客索引原文；链接为 `https://github.com/shengmaolin/blogs/blob/master/...` |
| 文末 | EN：`See all posts →` / ZH：`查看全部文章 →`，均链到 blogs 仓库 |
| 双语 | 区块标题与「查看全部」语义对齐；文章名不机翻 |

勿手改标记区内列表；改完索引后跑同步脚本或等 Action。

## 同步触发

1. `blogs` 的 `master` 推送且根 `README.md` 变更 → `repository_dispatch`（`blogs-updated`）
2. 本仓库每日 cron 兜底
3. 本仓库 `workflow_dispatch` 手动触发
4. 同步脚本或本 workflow 变更时随 `main` 推送重跑

`blogs` 侧通知依赖 secret `PROFILE_REPO_TOKEN`（对 `shengmaolin/shengmaolin` 有 `contents: write` 或可发 `repository_dispatch` 的 token）。未配置时推送通知跳过，仍可由每日 cron 补齐。

## 失败策略

- 拉不到索引、解析为空、主页缺少标记 → 失败退出，不写空列表
- 内容无变化 → 不 commit
