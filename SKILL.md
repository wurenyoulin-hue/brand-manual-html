# 品牌手册 HTML 生成器 · Brand Manual HTML Generator

_中英双语 · Bilingual_

---

## 这是什么 · What This Does

一句话：用 Node.js 脚本逐页生成品牌/产品手册的 HTML，最终合并为单文件滚动浏览或导出 PDF。

中文客户的项目（品牌手册、产品画册、个人品牌介绍），响应式全屏排版（100vw × 100vh），视觉为主、文案精炼，预期多轮修改。

---

## 什么时候用 · When to Use

- 客户需要品牌手册 / 产品目录 / 个人品牌页
- 响应式全屏，浏览器滚动浏览或导出 PDF
- 每页文案少，偏视觉呈现
- 需要多轮迭代（换图、改文案、调间距）

---

## 完整流程 · Full Workflow (6 阶段)

### 阶段 1：先写文字稿 · Copy First

> **跳过这一步直接排版 = 后面改的时间 x3**

- 所有页面的文案写在一个 markdown 文件里
- 客户确认所有文字后再碰 HTML
- 同时列出配图清单：哪页需要什么类型的图、图从哪来
- **关键决策**：纯色还是配图？（纯色更安全、更高级、不容易翻车）

### 阶段 2：视觉方向 · Visual Direction

在写任何代码之前，先和客户确认：

| 决策项 | 示例 |
|--------|------|
| 品牌调性 | 法式奢华 / 日式简约 / 现代科技 / 温暖手作 |
| 配色方案 | 从下方「预设主题色」里选一套，或自定义 5-6 个色 |
| 字体搭配 | 中英文各一（推荐 Noto Serif SC + Cormorant Garamond） |
| 装饰元素 | 金线/铜线/无线条 / 几何图形 / 留白为主 |
| 配图风格 | 产品图 / 氛围图 / 不配图纯色 |
| **交付形式** | 浏览器看 or 导出 PDF？→ 决定用固定尺寸还是自适应 |

> ⚠️ **先建 1 页预览给客户在自己的屏幕上确认**。颜色在不同显示器上差异巨大，全量建完再改 = 翻倍工作量。

---

## 🎨 预设主题色 · Preset Themes

**一开始就让客户从 6 套主题里选**，不用从零配。每套主题都包含亮页、暗页、accent 线、辅助文字全映射，切换只要一行 `setTheme()`。

### 主题一览 · Theme Overview

| # | 主题 | 用在哪 · Vibe | 核心色 · Key Colors |
|---|------|-------------|-------------------|
| 1 | 🟤 温暖金棕 · Warm Gold | 手作/烘焙/亲子/温暖品牌 | 暗 #2C2416 · 金 #C8A45C · 底 #F5F0E8 |
| 2 | 🔵 深海蓝 · Deep Sea | 科技/男装/理性品牌 | 暗 #1A2A3E · accent #5B9EBD · 底 #F2F5F8 |
| 3 | 🟢 林间绿 · Forest | 自然/健康/户外品牌 | 暗 #1E2D1E · accent #7A9B6A · 底 #F4F6F2 |
| 4 | 🔴 杂志风 · Editorial | 时尚/编辑风/大胆品牌 | 暗 #1C1C1C · accent #C73E3A · 底 #F8F5F0 |
| 5 | 🍇 梦幻酸甜葡萄紫 · Grape Dream | 护肤/美妆/女性品牌 | 暗 #3D274A · accent #7C5E8A · 底 #E0D1E6 |
| 6 | 🟤 红棕×蓝 · Rust & Blue | 复古/文艺/个性品牌 | 暗 #70191D · accent #D1601F · 蓝辅助 #5686BB |

### 主题自带的功能 · Built-in Theme Features

- ✅ 右上角浮动主题切换器（圆点 pill UI），客户自己点着看
- ✅ 一键切换亮页/暗页/分隔线/卡片 accent 全部联动
- ✅ 支持扩展：加 `accent2`（第二 accent 色）、`gold`（金色点缀）
- ✅ 生成脚本 `_build_demo.js` 一键出完整手册

### 客户想自定义配色？· Custom Color? 🔧

告诉客户给 3-6 个 hex 色值，剩下的配色自动推导。
例：「我想要深酒红 + 锈橙 + 一点蓝」→ 给 `#70191D #D1601F #5686BB` → 自动补全暗页/亮页/辅助文。

### 如何在脚本里切换主题 · How to Switch in Code

```javascript
const theme = themes.warmth;   // 换这个 key 就行
// warmth | deepsea | forest | magazine | grape | custom
```

### 阶段 3：逐页生成 · One Script Per Page

- 每页一个 `_gen_pX.js`，跑完出 `_PX_preview.html`
- 脚本互相独立：改 P3 不动 P1
- 大改动写新脚本 `_update-v3.js`，方便回退
- **只改文案不改结构时**：直接编辑原脚本重跑

### 阶段 4：合并 & 截图 · Merge & Screenshot

- `_merge.js` → 单文件所有页滚动浏览（客户打开一个链接就能看全部）
- `_screenshot_all.js` → 批量截图 → 贴进 PPT/PDF
- **合并时注意**：所有页面共享一套 CSS 类名，要用 section class（`.dark` / `.light`）区分深浅色背景，避免样式冲突

### 阶段 5：客户迭代 · Client Iteration

- 客户说"P3 改文案" → 只改 P3 脚本重跑
- 客户说"换张图" → 改脚本里图片路径，重跑
- 客户说"整体风格不对" → 回到阶段 2，不要硬改

### 阶段 6：交付 · Delivery

- 最终合并 → 截图 → PDF 或 PPT
- 脚本 + 图片归档到 `projects/<项目名>/`
- 清理生成的预览文件

---

## 脚本模板 · Script Template

```javascript
// _gen_pX.js — P[X] 页面标题
// 用法: node _gen_pX.js

const fs = require('fs');
const path = require('path');

// ⚠️ 中文内容禁止用 PowerShell Set-Content
// ⚠️ 必须用 Node.js fs.writeFileSync(路径, 内容, 'utf8')

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>P[X] — 页面标题</title>
<style>
/* ===== 配色 ===== */
:root {
  --主色: #2D2A4A;
  --底色: #F5F0EB;
  --金: #C4A060;
  --副文: #5C5A7A;
}

/* ===== 基础 ===== */
* { margin: 0; padding: 0; box-sizing: border-box; }
body {
  width: 100vw; height: 100vh;  /* 响应式全屏 */
  overflow: hidden;
  font-family: 'Noto Serif SC', 'Cormorant Garamond', serif;
}

/* ===== 你的页面样式 ===== */
/* ... */
</style>
</head>
<body>
  <!-- 页面内容 -->
</body>
</html>`;

const outPath = path.join(__dirname, '_PX_preview.html');
fs.writeFileSync(outPath, html, 'utf8');
console.log('P[X] 已生成:', outPath);
```

---

## 排版模式 · Layout Patterns

| 模式 | 结构 | 适合 |
|------|------|------|
| 🖼️ 全图叠文 | 满底图 + 渐变遮罩 + 文字 | 封面、章节页 |
| ⬛ 纯色居中 | 纯色背景 + 居中文字 | 品牌理念、结尾、宣言 |
| ◫ 左右分栏 | 左图右文 (60/40) | 产品介绍、创始人故事 |
| ▦ 卡片网格 | 3-6 张卡片横排 | 成分、特点、服务项目 |
| 📋 对照表格 | 左问题右方案的表格 | 痛点-方案对照页（P3 型） |
| ➡️ 流程箭头 | 步骤横排 + 箭头连接 | 合作流程、使用步骤 |

### 纯色高级感模式 · Pure Color Premium（新增）

> **配图不是必需品**。纯色 + 好的排版 > 随便找的图。

纯色页的要点：
- 深色底（如深绿 #2C332A）：白字 + 金线点缀，重心靠中间
- 浅色底（如和纸白 #F5F0E8）：深色字 + 留白充足
- 字号的层级关系比图片更重要
- 一行金线（1px, 80px 宽）就够了，别多

---

## 技术铁律 · Technical Guardrails

### ✅ 必须做 · ALWAYS

- 中文内容必须用 Node.js `fs.writeFileSync(path, content, 'utf8')`
- 默认用 `object-fit: contain`（保留完整图片）
- 每页独立脚本，方便回退
- 修改用版本号（`_update-v3.js`），不覆盖原文件
- 所有 CSS 必须放在 `<head>` 的 `<style>` 标签里
- **建完全部页面前，先建 1 页让客户在自己的屏幕上看**
- **最终合并成单文件 HTML，方便客户一个链接看完**

### ❌ 禁止 · NEVER

- 用 PowerShell 操作中文 HTML → 中文全部变 �
- `<style>` 标签写在 `<body>` 里 → CSS 代码变成可见文字
- 全量建完才给客户看 → 颜色/间距大概率要推翻
- 用 `write` 工具写 >19KB 的 HTML → 会被截断
- 同一项目混用 px 和 vw 字号系统
- 不经确认就用 `object-fit: cover`（客户可能想要完整画面）

---

## 翻车现场与修复 · Common Failures & Fixes

_来自实战中踩过的坑。Don't repeat these._

| 翻车现象 | 原因 | 修复 |
|----------|------|------|
| 页面只显示背景色，没内容 | `<style>` 被写在 `<body>` 里，CSS 变成了可见文字 | 把 CSS 移到 `<head>` → `<style>` 里 |
| 深色底下方多出一条奇怪色块 | 固定 1920×1080，但屏幕更高，body 之外露了默认白色 | 改用 `100vw×100vh` 自适应；或把 body 背景也设成同色 |
| 打开 HTML 要缩小才能看全 | 固定 1920 宽超过屏幕分辨率 | 改用响应式 `100vw` + `clamp()` |
| 合并文件后样式错乱 | 各页面用了同名 class（如 `.header`），合并后互相覆盖 | 用 section 类名区分（`.dark .header` vs `.light .header`） |
| 中文全部变乱码 | 用了 PowerShell `Set-Content`（默认 GBK）写 UTF-8 文件 | 只用 Node.js `fs.writeFileSync` |
| `write` 工具写的 HTML 缺尾巴 | 文件超过 19KB 被工具截断 | 用 `exec` + Node.js 脚本写入 |

---

## 尺寸选择 · Fixed vs Responsive

> **默认用响应式。** 只有纯截图/PDF 交付且对像素精度有要求时才用固定尺寸。

| | 响应式 (100vw × 100vh) 👍 推荐 | 固定 16:9 (1920×1080) |
|--|--|--|
| 适合场景 | 客户在浏览器里看（默认场景） | 导出 PDF/截图交付 |
| 字号 | `clamp(最小值, 理想值, 最大值)` | `px` 固定值 |
| 优点 | 任何屏幕都撑满，不会露白 | 截图一致性高 |
| 缺点 | 字号会随屏幕变化 | 小屏幕要缩小看；深色底下可能露白 |

**决策口诀**：客户在浏览器看 → 用响应式（默认）。只出 PDF → 用固定。

---

## 配色系统 · Color Systems

### 6 套预设主题色（生成脚本内置）

_（完整色值见上方「🎨 预设主题色」章节）_

| key | 名称 | 适合品牌类型 |
|-----|------|------------|
| `warmth` | 🟤 温暖金棕 | 手作/烘焙/亲子 |
| `deepsea` | 🔵 深海蓝 | 科技/男装/理性 |
| `forest` | 🟢 林间绿 | 自然/健康/户外 |
| `magazine` | 🔴 杂志风 | 时尚/编辑/大胆 |
| `grape` | 🍇 梦幻酸甜葡萄紫 | 护肤/美妆/女性 |
| `custom` | 🟤 红棕×蓝 | 复古/文艺/个性 |

### 实战项目配色（含经验教训）

**法式护肤 · French Skincare（[French Skincare Brand]）**
```
主色 #2D2A4A  深紫（LIBERTY/PLATINUM 系列）
底色 #F5F0EB  暖奶油
金色 #C4A060  装饰线
副文 #5C5A7A  深灰紫
绿色 #4A6741  植物元素
```

**日式简约 · Japanese Minimal（[Personal Brand]）**
```
Mori #2C332A  深绿（⚠实际偏沉重，下次选浅一号）
和纸 #F5F0E8  暖白
燕影 #8A9597  灰蓝
苔色 #8A9B7A  苔绿
微光 #C4A060  暖金
```

> 💡 **[Personal Brand]的教训**：深绿 #2C332A 实际效果偏沉重。日式简约推荐更浅的灰调（如 #3A3D38），或走米白 + 深棕路线。建 1 页预览确认颜色再继续。

### 品牌调性 → 推荐主题

| 品牌调性 | 推荐主题 | 备注 |
|----------|---------|------|
| 高端护肤/香水 | grape 葡萄紫 / warmth 金棕 | 深底 + 淡金/淡紫点缀 |
| 日式/北欧/极简 | forest 林间绿 | 浅底为主，深底为辅 |
| 科技/潮牌/男装 | deepsea 深海蓝 / magazine 杂志风 | 黑白 + 一个跳跃色 |
| 手作/烘焙/亲子 | warmth 温暖金棕 | 奶白 + 暖棕 |
| 复古/文艺/个性 | custom 红棕×蓝 | 大胆撞色 |

## 交付前自查 · Pre-Delivery Checklist

- [ ] 所有图片正常显示（contain vs cover 确认过）
- [ ] 深色底上文字对比度够（白色不低于 #FAFAF8）
- [ ] 装饰线/金线在各页一致（统一宽度和颜色）
- [ ] 每页内容不溢出不需滚动
- [ ] 页面顺序符合叙事逻辑
- [ ] 字体正常加载（中文：Noto Serif SC，英文/法文：Cormorant Garamond）
- [ ] 客户已在自己的屏幕上看过至少 1 页
- [ ] 合并文件中的 CSS 类名没有冲突

---

## 快速启动清单 · Quick Start

接到品牌手册需求时，先过这 5 个问题：

1. **用途**：客户在浏览器看 or 导出 PDF？
2. **品牌调性**：什么风格？（→ 选配色系统）
3. **配图策略**：客户提供图 / 找免费图 / 纯色不用图？
4. **页数和结构**：几页？每页什么内容？
5. **文案状态**：文字稿客户确认了没？（没确认 → 先出文字稿）

答案全有之后，走阶段 2（建 1 页预览）→ 确认 → 阶段 3（逐页生成）
