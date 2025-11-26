# 发布检查清单

在发布新版本前，请确保完成以下所有检查项。

## 发布前检查

### 代码质量

- [ ] 所有代码已通过 ESLint 检查
  ```bash
  pnpm lint
  ```

- [ ] 所有代码已格式化
  ```bash
  pnpm format
  ```

- [ ] 没有 TypeScript 错误
  ```bash
  pnpm build
  ```

- [ ] 所有组件都有完整的类型定义

### 文档

- [ ] README.md 已更新
  - [ ] 新组件已添加到组件列表
  - [ ] API 文档完整
  - [ ] 示例代码正确

- [ ] CHANGELOG.md 已更新
  - [ ] 记录了所有变更
  - [ ] 版本号正确
  - [ ] 日期正确

- [ ] 所有新组件都有演示文档
  - [ ] 基础用法示例
  - [ ] 高级用法示例
  - [ ] Props 说明
  - [ ] 代码示例

### 构建测试

- [ ] 构建成功无错误
  ```bash
  pnpm build
  ```

- [ ] 检查构建产物
  ```bash
  ls -la dist/
  ```
  应包含：
  - [ ] `index.js` (ES Module)
  - [ ] `index.umd.cjs` (UMD)
  - [ ] `index.d.ts` (类型声明)
  - [ ] `*.css` (样式文件)

- [ ] 类型声明文件完整
  ```bash
  cat dist/index.d.ts
  ```

- [ ] 样式文件正确生成
  ```bash
  cat dist/*.css
  ```

### 本地测试

- [ ] 在本地项目中测试
  ```bash
  # 在组件库目录
  pnpm link
  
  # 在测试项目目录
  pnpm link test-wellhole
  ```

- [ ] 测试 ES Module 导入
  ```tsx
  import { Button } from 'test-wellhole'
  ```

- [ ] 测试样式导入
  ```tsx
  import 'test-wellhole/style.css'
  ```

- [ ] 测试类型提示是否正常

### 版本管理

- [ ] 确定版本类型
  - [ ] Patch (0.0.x) - Bug 修复
  - [ ] Minor (0.x.0) - 新功能
  - [ ] Major (x.0.0) - 破坏性变更

- [ ] 更新版本号
  ```bash
  npm version patch|minor|major
  ```

- [ ] Git 标签已创建

### package.json 检查

- [ ] `name` 字段正确
- [ ] `version` 字段已更新
- [ ] `description` 准确描述项目
- [ ] `keywords` 包含相关关键词
- [ ] `author` 信息完整
- [ ] `license` 正确
- [ ] `repository` URL 正确
- [ ] `bugs` URL 正确
- [ ] `homepage` URL 正确
- [ ] `main` 指向正确的 UMD 文件
- [ ] `module` 指向正确的 ES 文件
- [ ] `types` 指向正确的类型文件
- [ ] `exports` 配置正确
- [ ] `files` 包含必要的文件
- [ ] `peerDependencies` 版本范围合理

## 发布流程

### 1. 最终检查

```bash
# 确保在 main 分支
git checkout main

# 拉取最新代码
git pull origin main

# 清理并重新安装依赖
rm -rf node_modules pnpm-lock.yaml
pnpm install

# 运行所有检查
pnpm lint
pnpm build
```

### 2. 更新版本

```bash
# 根据变更类型选择
npm version patch  # 0.0.1 -> 0.0.2
npm version minor  # 0.0.1 -> 0.1.0
npm version major  # 0.0.1 -> 1.0.0
```

### 3. 更新 CHANGELOG

编辑 `CHANGELOG.md`，将 `[Unreleased]` 部分移到新版本下：

```markdown
## [0.1.0] - 2024-01-01

### Added
- 新增 Card 组件
- 新增主题定制功能

### Fixed
- 修复 Button 组件样式问题

### Changed
- 优化构建配置
```

提交变更：

```bash
git add CHANGELOG.md
git commit -m "docs: update CHANGELOG for v0.1.0"
```

### 4. 构建

```bash
# 清理旧的构建产物
rm -rf dist

# 构建
pnpm build

# 验证构建产物
ls -la dist/
```

### 5. 发布到 npm

```bash
# 登录 npm（如果还未登录）
npm login

# 发布
npm publish

# 如果是 scoped package
npm publish --access public
```

### 6. 推送到 Git

```bash
# 推送代码和标签
git push origin main
git push origin --tags
```

### 7. 创建 GitHub Release

1. 访问 GitHub 仓库的 Releases 页面
2. 点击 "Draft a new release"
3. 选择刚创建的标签
4. 填写 Release 标题：`v0.1.0`
5. 复制 CHANGELOG 中的内容到描述
6. 点击 "Publish release"

## 发布后检查

### npm 包检查

- [ ] 在 npm 官网确认包已发布
  ```
  https://www.npmjs.com/package/test-wellhole
  ```

- [ ] 检查包信息
  ```bash
  npm info test-wellhole
  ```

- [ ] 检查包内容
  ```bash
  npm pack --dry-run
  ```

### 安装测试

- [ ] 在新项目中安装测试
  ```bash
  mkdir test-install
  cd test-install
  npm init -y
  npm install test-wellhole
  ```

- [ ] 验证文件结构
  ```bash
  ls -la node_modules/test-wellhole/
  ```

- [ ] 测试导入
  ```tsx
  import { Button } from 'test-wellhole'
  import 'test-wellhole/style.css'
  ```

### 文档更新

- [ ] 更新在线文档（如果有）
- [ ] 更新示例项目（如果有）
- [ ] 发布更新公告（如果需要）

## 回滚流程

如果发布后发现严重问题，需要回滚：

### 1. 撤销 npm 发布

```bash
# 72小时内可以撤销
npm unpublish test-wellhole@0.1.0

# 或者发布一个修复版本
npm version patch
npm publish
```

### 2. 删除 Git 标签

```bash
# 删除本地标签
git tag -d v0.1.0

# 删除远程标签
git push origin :refs/tags/v0.1.0
```

### 3. 回退代码

```bash
# 回退到上一个版本
git reset --hard v0.0.1

# 强制推送
git push origin main --force
```

## 常见问题

### Q: 发布失败，提示权限不足？

A: 确保已登录 npm 账号，并且有发布权限：
```bash
npm login
npm whoami
```

### Q: 包名已被占用？

A: 修改 `package.json` 中的 `name` 字段，或使用 scoped package：
```json
{
  "name": "@your-org/test-wellhole"
}
```

### Q: 类型声明文件没有生成？

A: 检查 `tsconfig.build.json` 和 `vite.config.ts` 配置，确保 `vite-plugin-dts` 正确配置。

### Q: 样式文件没有包含在包中？

A: 检查 `package.json` 的 `files` 字段，确保包含 `dist` 目录。

## 版本规划建议

### Patch 版本 (0.0.x)
- Bug 修复
- 文档更新
- 性能优化（不影响 API）
- 依赖更新

### Minor 版本 (0.x.0)
- 新增组件
- 新增功能
- 废弃 API（但保持兼容）
- 较大的性能改进

### Major 版本 (x.0.0)
- 破坏性变更
- 移除废弃的 API
- 重大架构调整
- 依赖的主版本升级

## 发布节奏建议

- **Patch**: 随时发布（发现 bug 立即修复）
- **Minor**: 每 2-4 周发布一次
- **Major**: 每 3-6 个月发布一次

---

**记住**: 发布是不可逆的操作，请务必仔细检查！
