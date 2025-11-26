# 主题定制指南

Test Wellhole 使用 Less 作为样式预处理器，提供了一套完整的主题变量系统，支持灵活的主题定制。

## 默认主题

### 色彩系统

```less
// 主题色
@primary-color: #1890ff;      // 主色调
@success-color: #52c41a;      // 成功色
@warning-color: #faad14;      // 警告色
@error-color: #ff4d4f;        // 错误色
@info-color: #1890ff;         // 信息色

// 中性色
@text-color: #333333;                // 主文本色
@text-color-secondary: #666666;      // 次要文本色
@text-color-disabled: #999999;       // 禁用文本色
@border-color: #d9d9d9;              // 边框色
@background-color: #ffffff;          // 背景色
@background-color-light: #fafafa;    // 浅背景色
```

### 尺寸系统

```less
// 圆角
@border-radius-base: 4px;     // 基础圆角
@border-radius-sm: 2px;       // 小圆角
@border-radius-lg: 8px;       // 大圆角

// 间距
@spacing-xs: 4px;             // 超小间距
@spacing-sm: 8px;             // 小间距
@spacing-md: 16px;            // 中等间距
@spacing-lg: 24px;            // 大间距
@spacing-xl: 32px;            // 超大间距

// 字体
@font-size-sm: 12px;          // 小字号
@font-size-base: 14px;        // 基础字号
@font-size-lg: 16px;          // 大字号
@font-size-xl: 20px;          // 超大字号
```

### 效果系统

```less
// 阴影
@box-shadow-base: 0 2px 8px rgba(0, 0, 0, 0.15);
@box-shadow-light: 0 1px 4px rgba(0, 0, 0, 0.08);

// 过渡
@transition-base: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
```

## 定制方法

### 方法一：覆盖 Less 变量（推荐）

在你的项目中创建一个主题文件，覆盖默认变量：

```less
// theme.less
@import 'test-wellhole/dist/test-wellhole.css';

// 覆盖主题变量
@primary-color: #00b96b;      // 修改主色调为绿色
@border-radius-base: 8px;     // 修改圆角为 8px
@font-size-base: 16px;        // 修改基础字号为 16px
```

然后在你的应用入口导入：

```tsx
import './theme.less'
```

### 方法二：CSS 变量（运行时）

使用 CSS 变量可以实现运行时主题切换：

```css
/* 在你的全局样式中 */
:root {
  --primary-color: #1890ff;
  --success-color: #52c41a;
  --error-color: #ff4d4f;
}

/* 暗色主题 */
[data-theme='dark'] {
  --primary-color: #177ddc;
  --background-color: #141414;
  --text-color: #ffffff;
}
```

然后在组件样式中使用：

```less
.btn-primary {
  background-color: var(--primary-color, @primary-color);
}
```

### 方法三：完全自定义

如果需要完全自定义样式，可以不导入默认样式，自己编写：

```tsx
// 不导入默认样式
// import 'test-wellhole/style.css'

// 导入你自己的样式
import './my-custom-styles.css'
```

## 主题示例

### 示例 1：蓝绿主题

```less
@primary-color: #00b96b;
@success-color: #52c41a;
@warning-color: #faad14;
@error-color: #ff4d4f;
```

### 示例 2：紫色主题

```less
@primary-color: #722ed1;
@success-color: #52c41a;
@warning-color: #faad14;
@error-color: #ff4d4f;
```

### 示例 3：暗色主题

```less
@primary-color: #177ddc;
@text-color: #ffffff;
@text-color-secondary: #a6a6a6;
@border-color: #434343;
@background-color: #141414;
@background-color-light: #1f1f1f;
```

### 示例 4：大字号主题

```less
@font-size-sm: 14px;
@font-size-base: 16px;
@font-size-lg: 18px;
@font-size-xl: 22px;

@spacing-sm: 10px;
@spacing-md: 20px;
@spacing-lg: 30px;
```

## 动态主题切换

### 使用 CSS 变量实现

```tsx
import { useState } from 'react'

const themes = {
  light: {
    '--primary-color': '#1890ff',
    '--background-color': '#ffffff',
    '--text-color': '#333333',
  },
  dark: {
    '--primary-color': '#177ddc',
    '--background-color': '#141414',
    '--text-color': '#ffffff',
  },
}

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  const applyTheme = (themeName: 'light' | 'dark') => {
    const root = document.documentElement
    const themeVars = themes[themeName]
    
    Object.entries(themeVars).forEach(([key, value]) => {
      root.style.setProperty(key, value)
    })
    
    setTheme(themeName)
  }

  return (
    <div>
      <button onClick={() => applyTheme('light')}>浅色主题</button>
      <button onClick={() => applyTheme('dark')}>深色主题</button>
    </div>
  )
}
```

### 使用 Context 管理主题

```tsx
import { createContext, useContext, useState } from 'react'

interface ThemeContextType {
  theme: 'light' | 'dark'
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}
```

## 组件级样式定制

### 通过 className

所有组件都支持自定义 className：

```tsx
<Button className="my-custom-button">Custom Button</Button>
```

```css
.my-custom-button {
  background: linear-gradient(45deg, #fe6b8b 30%, #ff8e53 90%);
  border: 0;
  color: white;
  padding: 12px 30px;
}
```

### 通过 style

支持内联样式：

```tsx
<Button style={{ backgroundColor: '#00b96b', borderRadius: '20px' }}>
  Custom Style
</Button>
```

## 最佳实践

### 1. 使用主题变量

始终使用主题变量而非硬编码：

```less
// ❌ 不推荐
.my-component {
  color: #333;
  padding: 16px;
}

// ✅ 推荐
.my-component {
  color: @text-color;
  padding: @spacing-md;
}
```

### 2. 保持一致性

在整个应用中使用统一的主题变量，保持视觉一致性。

### 3. 语义化命名

使用语义化的变量名，如 `@primary-color` 而非 `@blue-color`。

### 4. 渐进增强

先使用默认主题，确保基础功能正常，再进行定制。

### 5. 测试多主题

如果支持主题切换，确保在不同主题下都能正常显示。

## 常见问题

### Q: 修改主题变量后不生效？

A: 确保：
1. 主题文件在组件库样式之后导入
2. Less 编译配置正确
3. 清除浏览器缓存

### Q: 如何只修改某个组件的样式？

A: 使用更具体的选择器或 className：

```less
.my-page {
  .btn-primary {
    background-color: #00b96b;
  }
}
```

### Q: 支持 CSS-in-JS 吗？

A: 组件库使用 Less，但你可以在自己的项目中使用任何样式方案，通过 className 或 style 覆盖样式。

## 参考资源

- [Less 官方文档](https://lesscss.org/)
- [CSS 变量 MDN](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Using_CSS_custom_properties)
- [Material Design 色彩系统](https://material.io/design/color)
- [Ant Design 定制主题](https://ant.design/docs/react/customize-theme-cn)
