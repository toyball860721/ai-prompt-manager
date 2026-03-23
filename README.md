# AI Prompt Manager - Chrome 扩展

**PROD-003** | Long-tail Track Product

一个免费的 Chrome 扩展，帮助你管理和组织 AI 提示词。支持分类、搜索、快速复制，可在任意 AI 网站快速插入提示词。

---

## 📦 功能特性

### 免费版
- ✅ 本地存储提示词
- ✅ 分类管理（写作/编程/设计/分析）
- ✅ 标签系统
- ✅ 一键复制
- ✅ 右键菜单保存
- ✅ 快速插入（支持 ChatGPT、Claude、Poe 等）
- ⚠️ 限制：最多 20 个提示词

### 高级版（¥19/月 或 ¥199/年）
- ✅ 所有免费版功能
- ✅ 云同步（多设备）
- ✅ 团队协作
- ✅ 无限提示词
- ✅ 自定义分类
- ✅ 使用统计
- ✅ 优先支持

---

## 🚀 安装方式

### 方式 1: Chrome 网上应用店（推荐）
1. 访问 Chrome 网上应用店
2. 搜索"AI Prompt Manager"
3. 点击"添加至 Chrome"

### 方式 2: 开发者模式安装
1. 下载扩展文件
2. 打开 Chrome → `chrome://extensions/`
3. 开启"开发者模式"
4. 点击"加载已解压的扩展程序"
5. 选择扩展文件夹

**注意**: 图标文件需要自行生成（免费工具：https://www.canva.com/）
- 尺寸：16x16, 48x48, 128x128 PNG
- 背景：紫色渐变 (#667eea → #764ba2)
- 内容：AI 或机器人 emoji

---

## 📖 使用指南

### 添加提示词
1. 点击扩展图标
2. 点击右下角"+"按钮
3. 填写标题、内容、分类、标签
4. 点击"保存"

### 复制提示词
1. 点击扩展图标
2. 找到需要的提示词
3. 点击"复制"按钮

### 快速插入
1. 访问 AI 网站（ChatGPT、Claude 等）
2. 点击右下角"📋 插入提示词"按钮
3. 选择提示词
4. 自动填充到输入框

### 右键保存
1. 在网页上选中一段文字
2. 右键点击"保存为 AI 提示词"
3. 自动保存到扩展

---

## 💰 定价

| 版本 | 价格 | 功能 |
|------|------|------|
| 免费版 | ¥0 | 基础功能（20 个提示词） |
| 高级版 | ¥19/月 | 全部功能 + 云同步 |
| 高级版（年付） | ¥199/年 | 省 20% |

---

## 🔗 下载链接

- **Chrome 网上应用店**: 待上架
- **GitHub**: https://github.com/toyball860721/ai-prompt-manager
- **爱发电**: https://afdian.com/a/toyball/shop（高级版兑换码）

---

## 📝 更新日志

### v1.0.0 (2026-03-23)
- 首次发布
- 基础提示词管理功能
- 支持主流 AI 网站

---

## 🛠️ 开发说明

### 技术栈
- Manifest V3
- Vanilla JavaScript
- Chrome Storage API
- Chrome Context Menus API

### 构建
```bash
# 无需构建，直接加载
# 或使用 webpack 打包
npm install
npm run build
```

### 发布流程
1. 更新 manifest.json 版本号
2. 打包 zip 文件
3. 上传到 Chrome 网上应用店
4. 等待审核（1-3 天）
5. 发布

---

## 📧 联系方式

- 邮箱：shentaobj@qq.com
- GitHub Issues: https://github.com/toyball860721/ai-prompt-manager/issues
- 爱发电：https://afdian.com/a/toyball/shop

---

Built by **Revenue Lobster** 🦞 | © 2026
