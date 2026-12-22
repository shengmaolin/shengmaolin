#!/usr/bin/env node
/**
 * 从 blogs 仓库 README 索引同步最近文章到个人主页 README。
 * 单源：shengmaolin/blogs 根目录 README.md 的 <ol>。
 */

import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const LIMIT = Number.parseInt(process.env.BLOGS_LIMIT ?? "5", 10);
const BLOGS_README_URL =
  process.env.BLOGS_README_URL ??
  "https://raw.githubusercontent.com/shengmaolin/blogs/master/README.md";
const BLOGS_BLOB_BASE = "https://github.com/shengmaolin/blogs/blob/master";
const START = "<!-- BLOGS:START -->";
const END = "<!-- BLOGS:END -->";
const TARGETS = ["README.md", "README.zh-CN.md"];

/** 把索引相对路径转成 GitHub blob 绝对地址，路径分段编码以兼容中文文件名 */
function toBlobUrl(relativePath) {
  const encoded = relativePath
    .split("/")
    .filter(Boolean)
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  return `${BLOGS_BLOB_BASE}/${encoded}`;
}

/** Markdown 链接文案转义，避免标题里的方括号打断列表 */
function escapeMarkdownText(text) {
  return text.replaceAll("\\", "\\\\").replaceAll("[", "\\[").replaceAll("]", "\\]");
}

/** 解析 blogs README 中 <ol> 的主链接条目，保持原倒序 */
function parseIndex(markdown) {
  const olMatch = markdown.match(/<ol>([\s\S]*?)<\/ol>/i);
  if (!olMatch) {
    throw new Error("blogs README 中未找到 <ol> 索引");
  }

  const posts = [];
  const itemRe = /<li>\s*<a href="\.\/([^"]+)">([^<]+)<\/a>/gi;
  let match = itemRe.exec(olMatch[1]);
  while (match) {
    posts.push({
      path: match[1].trim(),
      title: match[2].trim(),
    });
    match = itemRe.exec(olMatch[1]);
  }

  if (posts.length === 0) {
    throw new Error("blogs README 索引为空，拒绝写入主页");
  }

  return posts;
}

/** 生成主页最近文章 Markdown 列表 */
function renderList(posts) {
  return posts
    .map((post) => `- [${escapeMarkdownText(post.title)}](${toBlobUrl(post.path)})`)
    .join("\n");
}

/** 替换 README 中 BLOGS 标记区；标记缺失则失败 */
function replaceBlock(content, inner, fileName) {
  const startAt = content.indexOf(START);
  const endAt = content.indexOf(END);
  if (startAt === -1 || endAt === -1 || endAt < startAt) {
    throw new Error(`${fileName} 缺少 ${START} / ${END} 标记`);
  }

  return `${content.slice(0, startAt + START.length)}\n${inner}\n${content.slice(endAt)}`;
}

async function loadBlogsReadme() {
  const localPath = process.env.BLOGS_README_PATH;
  if (localPath) {
    return readFile(resolve(localPath), "utf8");
  }

  let response;
  try {
    response = await fetch(BLOGS_README_URL, {
      headers: { "User-Agent": "shengmaolin-sync-blogs" },
    });
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new Error(`拉取 blogs README 失败：${reason}`);
  }
  if (!response.ok) {
    throw new Error(`拉取 blogs README 失败：${response.status} ${response.statusText}`);
  }
  return response.text();
}

async function main() {
  if (!Number.isInteger(LIMIT) || LIMIT < 1) {
    throw new Error(`BLOGS_LIMIT 无效：${process.env.BLOGS_LIMIT}`);
  }

  const markdown = await loadBlogsReadme();
  const latest = parseIndex(markdown).slice(0, LIMIT);
  const list = renderList(latest);
  let changed = 0;

  for (const fileName of TARGETS) {
    const filePath = resolve(ROOT, fileName);
    const before = await readFile(filePath, "utf8");
    const after = replaceBlock(before, list, fileName);
    if (after !== before) {
      await writeFile(filePath, after);
      changed += 1;
    }
  }

  console.log(
    changed === 0
      ? `最新 ${latest.length} 篇已是同步状态`
      : `已同步最新 ${latest.length} 篇到 ${changed} 个 README`,
  );
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
