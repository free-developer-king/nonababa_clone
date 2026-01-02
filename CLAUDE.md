# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概览

这是一个基于 **Next.js 16 (App Router)** + **React 19** + **TypeScript** 的现代 Web 应用，名为 "Nano Banana" - 一个 AI 驱动的图片编辑器。

## 技术栈

- **框架**: Next.js 16 (App Router 架构)
- **UI**: React 19 + TypeScript
- **样式**: Tailwind CSS v4 + shadcn/ui 组件库
- **状态管理**: React Hooks (react-hook-form + zod)
- **图标**: Lucide React
- **包管理器**: pnpm

## 开发命令

```bash
# 开发服务器
pnpm dev

# 生产构建
pnpm build

# 启动生产服务器
pnpm start

# 代码检查
pnpm lint
```

## 项目结构

```
app/                    # Next.js App Router 页面
  ├── layout.tsx       # 根布局（定义主题、字体等全局配置）
  └── page.tsx         # 首页（营销页面）

components/            # React 组件
  ├── ui/             # shadcn/ui 基础组件库（不要直接修改，使用 shadcn CLI 添加）
  ├── header.tsx      # 导航头部
  ├── hero.tsx        # 主要内容区
  ├── image-editor.tsx # 核心功能：图片编辑器
  └── ...            # 其他业务组件

hooks/                # 自定义 React Hooks
lib/                  # 工具函数和配置
public/               # 静态资源
```

## 架构要点

### App Router 约定
- 所有 `app/` 目录下的组件默认是服务器组件，需要交互的组件必须添加 `"use client"` 指令
- `app/layout.tsx` 是根布局，定义了主题提供者、字体等全局配置

### 组件开发模式
- 所有业务组件都是客户端组件（`"use client"`）
- 使用 React Hooks 进行状态管理
- 表单验证使用 `react-hook-form` + `zod`
- 样式完全基于 Tailwind CSS 工具类

### shadcn/ui 组件库
- 位置：`components/ui/`
- 这些是自动生成的组件，更新时使用 `shadcn` CLI 而非手动编辑
- 组件基于 Radix UI primitives，提供完整的无障碍访问支持

### 样式系统
- 使用 Tailwind CSS v4 语法
- 主题变量定义在 `app/globals.css` 中
- 支持亮色/暗色主题切换（通过 `next-themes`）
- 颜色系统基于 OKLCH 色彩空间

### 核心功能组件

**ImageEditor** (`components/image-editor.tsx`)
- 这是应用的核心功能组件
- 处理图片上传（支持拖放，最大 10MB，格式：PNG/JPG/WEBP）
- AI 图片编辑界面（当前为模拟实现）
- 编辑结果展示和下载

## 重要配置

### Next.js 配置 (`next.config.mjs`)
- 禁用了 TypeScript 编译错误检查（`typescript.ignoreBuildErrors: true`）
- 禁用了图片优化（`images.unoptimized: true`）
- 这些配置是为了提升开发体验和构建速度

### TypeScript 配置
- 路径别名：`@/*` 指向项目根目录
- 严格模式已启用

### Tailwind CSS 配置
- 使用 Tailwind v4 的新语法（通过 PostCSS 导入）
- 自定义 CSS 变量定义在 `app/globals.css`

## 开发约定

1. **文件命名**: 组件文件使用 kebab-case（如 `image-editor.tsx`）
2. **类型安全**: 所有组件和函数应使用 TypeScript 类型
3. **响应式设计**: 所有 UI 必须支持移动端和桌面端
4. **主题支持**: 新组件应支持亮色/暗色主题（使用 Tailwind 的 `dark:` 前缀）
5. **组件导入**: 使用路径别名 `@/` 从根目录导入

## 当前功能状态

- ✅ 完整的前端架构和 UI
- ✅ 图片上传功能（前端）
- ⚠️ AI 编辑功能为模拟实现（需要集成真实 AI API）
- ✅ 响应式设计和主题切换

## 扩展建议

要将此应用从演示版本转换为完整产品，需要：

1. **集成 AI API**: 将 `image-editor.tsx` 中的模拟编辑逻辑替换为真实的 AI 图片编辑 API（如 OpenAI DALL-E、Stability AI 等）
2. **后端 API**: 创建 API 路由（`app/api/`）处理图片上传和 AI 请求
3. **状态管理**: 考虑添加更复杂的状态管理（Zustand、Jotai）如果需要全局状态
4. **错误处理**: 添加完整的错误处理和用户反馈机制
5. **测试**: 添加单元测试和集成测试
