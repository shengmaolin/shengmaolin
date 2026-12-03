# Maolin 工作经历明细

与 SKILL.md 总览表对应。更新简历事实时先改本文件，再同步对外 README / 求职材料。

---

## 🟢 2024.11 — 2026.09 · 上海迪士尼

**角色：** Hotel FE Leader (L3)  
**团队：** 5 人前端

**职责：** 担任 HMH 前端负责人，负责项目进度、前端框架搭建、公共组件封装、系统性能优化和前端工程化，把控按期高质量交付。

| 层 | 技术 |
|:--|:--|
| 框架 | Qiankun（微前端）、Angular、SSR、antd、React |
| 服务 | Node.js、Nest.js |
| 打包 | Webpack、Vite |
| 其他 | Cursor、SonarQube、GitHub-Disney、SHDR-SDK |

### 项目

| # | 项目 | 做了什么 |
|:-:|:--|:--|
| 1 | **酒店应用（HMH）** | Disney 酒店首款面向入住游客的一站式服务：自助前台入住、客房服务、园区游玩和增值消费，覆盖入住到离店。基于 Qiankun 实现 Web PC、Web Mobile、App、微信多端统一访问。技术栈：Qiankun、Angular（Mulan UI / Figment）、Nest.js、Webpack。 |
| 2 | **CMS（HAP）** | 0 到 1 自研 CMS，统一管理酒店应用的内容与业务配置，支撑 3 家酒店运营。模块：用户权限（ACL）、内容建模（Schema）、内容配置（Contents）、系统配置（XSettings）、多语言（i18n）、媒体（Media）。Field：string、number、boolean、richtext、media、date、array、reference、struct。技术栈：Angular（ng-zorro-antd）、Node.js、Nest.js、Webpack、Java、MySQL。 |
| 3 | **CMS（ACP）** | 基于 Headless CMS 管理 Disney 全应用的内容与业务配置。技术栈：HashBrown CMS、Angular、Node.js、Webpack、MongoDB。 |
| 4 | **性能与测试** | 构建体积 ≤ 1 MB；首屏加载 ≤ 2 s；单元测试覆盖率 85%；骨架屏覆盖率 80%。 |

### 工程化

| # | 建设 | 做了什么 |
|:-:|:--|:--|
| 1 | **Mulan UI** | 兼容 React / Vue / Angular，去掉单框架限制，并推动组件库落地 |
| 2 | **Figment** | SHDR 首个图标库，支持设计稿 Design Push 自动同步，并在跨部门推广 |
| 3 | **AI Skill** | 落地 Submit PR、Check PR、Copy Skill、Push Jira 等自动化研发技能 |
| 4 | **svg2ttf** | 自研字体图标转换工具 |

### 技术管理

- 前端组完成 18 次技术分享。
- 完成大型分享《提高生产力工具 – AI Cursor》，并实操演示 AI 自动化技能。
- 沉淀 Wiki：业务方案、系统架构、API（Postman）、跨系统对接、前端规范。

---

## 🟡 2024.08 — 2024.11 · 上海取势慧道电子科技有限公司

**角色：** 前端 Leader  
**团队：** 8 人前端

**职责：** 担任前端 Leader，负责前端框架搭建、公共组件文档和性能优化。

| 层 | 技术 |
|:--|:--|
| 框架 | React、jQuery |
| 服务 | Node.js、Next.js、Docker |
| 其他 | Cursor、Webpack、WebView |

### 项目

| # | 项目 | 做了什么 |
|:-:|:--|:--|
| 1 | **AI 作文批改** | 公司首个 AI + 图像落地项目。完成技术方案、技术验证和业务上线，打开新的智能业务场景。 |
| 2 | **AI 推广视频** | 负责新业务方向落地。基于 AI + 视频切片，按用户文案自动生成可分发到主流平台的营销视频。项目获得公司认可，并创造可观收益。 |
| 3 | **App 在线商城及管理中台** | 搭建 App 内商城，成为平台用户活跃度最高的栏目。集成积分与在线支付，中台覆盖商品、订单、财务和物流（对接物流公司）。 |

---

## 🟠 2017.04 — 2024.05 · 永辉超市股份有限公司

**角色：** 供应链前端 Leader (P6+)  
**团队：** 10+ 人前端

**职责：** 担任供应链前端团队负责人，负责整体前端架构、公共组件文档、可复用业务组件、Web 性能优化和代码审核，保证高质量、标准化交付。

| 层 | 技术 |
|:--|:--|
| 框架 | React（antd）、Vue（element）、jQuery |
| 跨端 / 微前端 | wxs、Taro、WebView、Electron、Flutter、Qiankun |
| 打包 | Webpack、Gulp、Vite、Rollup |
| 服务 | Node.js、Koa、WebSocket |
| 其他 | Cursor、Sentry、ECharts / QuickChart、Handsontable |

### To B

| # | 项目 | 做了什么 |
|:-:|:--|:--|
| 1 | **供应链中台** | 主导多个独立子系统集成，建成统一企业平台，并被指定为核心战略业务平台之一。统一用户认证和多技术栈集成，制定跨系统业务逻辑与 UI 规范；落地 Qiankun、OA 登录对接、内置页签。技术栈：Qiankun、React（antd / redux / yh-components）、Vue（element / vux）、Webpack。 |
| 2 | **供应商系统（glzx）** | 完成全面改造并正式上线，提高业务运营效率。整合多种技术框架，优化 UI 与交互，搭建大数据可视化；使用 Qiankun，并完成加密算法升级和大数据下载切片。技术栈：Qiankun、React（antd / redux）、Vue（element / vux）、Webpack。 |
| 3 | **自助收银机** | Electron + React 的 0 到 1 桌面应用，已在全国门店使用。WebSocket 与硬件稳定通信；支持多终端安装、OTA 升级、开机自启动，以及在线查看设备信息与运行状态。技术栈：Electron、React、WebSocket、Webpack。 |
| 4 | **其他中台** | Excel 在线编辑、打印模板配置、称重设备界面、小程序首页灵活配置。技术栈：React（antd）、Vue（element）、Handsontable、Webpack。 |

### To C

| # | 项目 | 技术 |
|:-:|:--|:--|
| 1 | 微信小程序：页面配置化，集成在线地图、购物车、支付 | wxs、Rollup |
| 2 | 公众号 H5 营销活动：游戏活动配置化，以及可视化后台 | React、Taro |
| 3 | App 内嵌 H5：地图定位，封装通用 Form | React、antd-mobile |

### 工程化

| # | 建设 | 做了什么 |
|:-:|:--|:--|
| 1 | **监控系统** | 0 到 1 搭建，覆盖监控埋点、日志分析和线上告警。技术栈：Vue（element）、Node.js、Koa、ECharts / QuickChart。 |
| 2 | **代码质量分析** | 0 到 1 搭建 SonarQube，提升代码质量、降低线上故障。技术栈：SonarQube、MySQL、Nginx。 |
| 3 | **工具链** | Chrome 工具、Node.js 命令（接入 CI/CD Docker 工作流），并参与其他系统开发。技术还覆盖 Flutter、Gulp、Vite、Sentry。 |

### 技术管理

- 沉淀永辉知识库（Confluence）：业务需求与方案、系统架构与流程、跨系统对接规范、上线规范。
- 在个人微信公众号「撩前端」分享 25+ 篇技术文章。

---

## 🔴 2014.10 — 2017.03 · 上海谋乐网络科技有限公司

**角色：** Web 前端工程师（前端小组负责人 / 前端实习生导师）  
**团队：** 5 人（实习生 3 人）

**职责：** 负责公司 Web 端和移动端。

| 层 | 技术 |
|:--|:--|
| 框架 | jQuery、Bootstrap 3 |
| 插件 | UEditor、Highcharts |
| 服务 | Java、MySQL |

### 项目

| # | 项目 | 做了什么 |
|:-:|:--|:--|
| 1 | **公司网站（漏洞银行、企业 SRC）** | 参与官网从 0 到 1 建设。扩展和定制第三方插件，满足个性化业务，提高可扩展性。 |
| 2 | **应急监控后台（百联网、国城金融）** | 实现应急响应、自动预警通知和动态数据可视化。 |

### 工程化与难点

- 自研 Less 版框架、Web 版「朋友圈」和评论表情包插件，并对 UEditor 做定制扩展。
- 配置 Nginx 路由：反向代理、重定向、隐藏真实地址。
- 封装 jQuery 链式调用；实现时间轴滚动；在复制内容时附加版权信息。

---

## ⚪ 2014.02 — 2014.08 · 上海一康实业发展有限公司

**角色：** PHP 开发

**职责：** 负责公司官网和产品网站的全周期研发、迭代和日常维护。

| 层 | 技术 |
|:--|:--|
| 栈 | PHP、MySQL、HTML、CSS、jQuery |

### 项目

| # | 项目 | 做了什么 |
|:-:|:--|:--|
| 1 | **公司官网** | 独立完成官网从 0 到 1 的全栈开发和长期维护，涵盖前端呈现和基本后端数据对接。 |
| 2 | **产品网站（瑞芙臣）** | 用织梦 CMS 搭建产品网站，独立编写 PHP 模板做动态渲染。覆盖产品展示、营销活动发布和品牌推广。 |
| 3 | **兼容与交互** | 解决 IE6 透明图像等低版本浏览器兼容问题；基于 jQuery 开发交互动画，优化使用体验。 |
