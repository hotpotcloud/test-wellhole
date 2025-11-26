# 贡献指南

感谢你考虑为 Test Wellhole 组件库做出贡献！

## 开发环境设置

### 前置要求

- Node.js >= 18
- pnpm >= 8
- Git

### 克隆仓库

```bash
git clone <repository-url>
cd test-wellhole
pnpm install
```

## 开发工作流

### 1. 创建分支

从 `main` 分支创建新的功能分支：

```bash
git checkout -b feature/your-feature-name
# 或
git checkout -b fix/your-bug-fix
```

### 2. 开发组件

#### 组件开发步骤

1. 在 `src/components/` 创建组件目录
2. 实现组件逻辑和样式
3. 在 `src/index.ts` 导出组件
4. 在 `example/demos/` 创建演示文档
5. 运行 `pnpm dev` 预览效果

#### 组件开发规范

**文件命名:**
- 组件目录使用 PascalCase: `Button`, `Input`, `DatePicker`
- 文件名: `index.tsx`, `style.less`

**代码规范:**
- 使用函数组件 + TypeScript
- Props 接口命名: `ComponentNameProps`
- 导出 Props 类型供外部使用
- 使用 `FC<Props>` 类型标注组件

**样式规范:**
- 使用 Less 编写样式
- 类名使用 kebab-case: `.btn`, `.btn-primary`
- 使用 BEM 命名规范（可选）
- 引入主题变量: `@import '../../styles/variables.less'`
- 使用主题变量而非硬编码颜色值

**示例:**

```tsx
import type { FC, ReactNode } from 'react'
import './style.less'

export interface ButtonProps {
  children: ReactNode
  type?: 'primary' | 'default'
  onClick?: () => void
}

const Button: FC<ButtonProps> = ({ 
  children, 
  type = 'default',
  onClick 
}) => {
  return (
    <button 
      className={`btn btn-${type}`}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export default Button
```

### 3. 编写文档

在 `example/demos/` 目录创建组件演示：

```tsx
import { YourComponent } from '../../src/index.ts'
import type { DemoSection } from './index.tsx'

const YourComponentDemo: DemoSection[] = [
  {
    title: '基础用法',
    description: '最简单的用法',
    component: (
      <YourComponent>内容</YourComponent>
    ),
    code: `<YourComponent>内容</YourComponent>`,
  },
  {
    title: '高级用法',
    description: '更多配置选项',
    component: (
      <YourComponent prop="value">内容</YourComponent>
    ),
    code: `<YourComponent prop="value">内容</YourComponent>`,
  },
]

export default YourComponentDemo
```

### 4. 代码检查

提交前确保代码通过检查：

```bash
# 自动修复 ESLint 问题
pnpm lint:fix

# 格式化代码
pnpm format

# 手动检查
pnpm lint
```

### 5. 提交代码

使用规范的提交信息：

```bash
git add .
git commit -m "feat: add YourComponent"
```

**提交信息规范:**

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Type 类型:**
- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码格式调整（不影响功能）
- `refactor`: 重构（不是新功能也不是修复）
- `perf`: 性能优化
- `test`: 测试相关
- `chore`: 构建过程或辅助工具的变动

**示例:**

```
feat(Button): add loading state

- Add loading prop to Button component
- Add spinner icon when loading
- Disable button when loading

Closes #123
```

### 6. 推送并创建 PR

```bash
git push origin feature/your-feature-name
```

然后在 GitHub 上创建 Pull Request。

## Pull Request 规范

### PR 标题

使用与 commit 相同的规范：

```
feat(Button): add loading state
fix(Input): resolve focus issue
docs: update README
```

### PR 描述模板

```markdown
## 变更类型
- [ ] 新功能
- [ ] Bug 修复
- [ ] 文档更新
- [ ] 代码重构
- [ ] 性能优化
- [ ] 其他

## 变更说明
简要描述本次变更的内容和原因

## 相关 Issue
Closes #issue_number

## 测试
- [ ] 本地测试通过
- [ ] 文档预览正常
- [ ] 代码检查通过

## 截图（如适用）
添加截图展示变更效果
```

## 代码审查

所有 PR 都需要经过代码审查才能合并。审查重点：

1. **功能正确性**: 是否实现了预期功能
2. **代码质量**: 是否遵循项目规范
3. **性能**: 是否有性能问题
4. **可维护性**: 代码是否易于理解和维护
5. **文档**: 是否有完整的文档和示例

## 发布流程

仅维护者可以发布新版本：

### 1. 更新版本号

```bash
# 根据变更类型选择
npm version patch  # 0.0.1 -> 0.0.2 (bug 修复)
npm version minor  # 0.0.1 -> 0.1.0 (新功能)
npm version major  # 0.0.1 -> 1.0.0 (破坏性变更)
```

### 2. 更新 CHANGELOG

在 `CHANGELOG.md` 中记录本次发布的变更：

```markdown
## [0.1.0] - 2024-01-01

### Added
- 新增 YourComponent 组件

### Fixed
- 修复 Button 组件的样式问题

### Changed
- 优化主题变量系统
```

### 3. 构建和测试

```bash
pnpm build
pnpm lint
```

### 4. 发布到 npm

```bash
npm publish
```

### 5. 推送标签

```bash
git push origin main --tags
```

## 问题反馈

### 提交 Issue

提交 Issue 时请包含：

1. **问题描述**: 清晰描述遇到的问题
2. **复现步骤**: 如何复现该问题
3. **期望行为**: 期望的正确行为是什么
4. **环境信息**: 
   - 组件库版本
   - React 版本
   - 浏览器版本
   - 操作系统
5. **代码示例**: 最小可复现代码
6. **截图**: 如果适用

### Issue 模板

```markdown
## 问题描述
简要描述问题

## 复现步骤
1. 
2. 
3. 

## 期望行为
描述期望的行为

## 实际行为
描述实际发生的行为

## 环境信息
- 组件库版本: 0.0.1
- React 版本: 19.0.0
- 浏览器: Chrome 120
- 操作系统: Windows 11

## 代码示例
\`\`\`tsx
// 最小可复现代码
\`\`\`

## 截图
如果适用，添加截图
```

## 社区准则

- 尊重所有贡献者
- 保持友好和专业的态度
- 接受建设性的批评
- 关注对项目最有利的事情
- 对其他社区成员表示同理心

## 获取帮助

如有任何问题，可以通过以下方式获取帮助：

- 提交 Issue
- 在 PR 中提问
- 查看现有文档

感谢你的贡献！🎉
